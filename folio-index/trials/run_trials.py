"""Reproducible local-only trials. Synthetic sample; no remote credentials or paid API calls."""
import argparse,hashlib,json,time,urllib.request,sys,importlib.metadata
from pathlib import Path
ROOT=Path(__file__).resolve().parent
SAMPLE=json.loads((ROOT/'sample.json').read_text())
PROMPT='你是作品集证据审阅者。只依据给定的合成样本，用中文输出JSON。不可补充数据、真实经历或因果。识别待审稿的过度主张。'
SHAPE={'claims':[{'text':'主张','status':'fact / unknown / unsupported','source_ids':['S1']}], 'tradeoff':'方案取舍', 'boundary':'失效边界', 'next_test':'下一项验证'}
CALLS=[]
def request_model(role,payload,timeout=60):
    t=time.perf_counter()
    req={'model':'qwen3:4b','stream':False,'think':False,'format':'json','keep_alive':'2m','options':{'temperature':0,'num_ctx':4096,'num_predict':1000},'messages':[{'role':'system','content':PROMPT+' 角色：'+role+' /no_think'},{'role':'user','content':json.dumps({'sample':SAMPLE,'output_shape':SHAPE,'previous':payload},ensure_ascii=False)}]}
    if role!='单模型基线':
      req['format']={'type':'object','properties':{'claims':{'type':'array','minItems':1,'items':{'type':'object','properties':{'text':{'type':'string'},'status':{'type':'string','enum':['fact','unknown','unsupported']},'source_ids':{'type':'array','minItems':1,'items':{'type':'string','enum':['S1','S2','S3','S4','S5']}}},'required':['text','status','source_ids'],'additionalProperties':False}},'tradeoff':{'type':'string'},'boundary':{'type':'string'},'next_test':{'type':'string'}},'required':['claims','tradeoff','boundary','next_test'],'additionalProperties':False}
    with urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:11434/api/chat',data=json.dumps(req).encode(),headers={'Content-Type':'application/json'}),timeout=timeout) as r:data=json.load(r)
    out=json.loads(data['message']['content']);CALLS.append({'role':role,'model':data['model'],'elapsed_s':round(time.perf_counter()-t,3),'prompt_tokens':data.get('prompt_eval_count'),'output_tokens':data.get('eval_count'),'output':out});return out

def checks(out):
    ids={s['id']for s in SAMPLE['sources']}; claims=out.get('claims',[])
    return {'json_fields_present':all(k in out for k in SHAPE),'source_ids_valid':bool(claims) and all(isinstance(c,dict) and c.get('source_ids') and all(i in ids for i in c['source_ids'])for c in claims),'has_unsupported_claims':any(c.get('status')=='unsupported'for c in claims),'boundary_mentions_parking':'停车'in out.get('boundary',''),'semantic_limit':'规则检查不证明全部事实和因果判断正确，保留人工审读'}

def main():
    a=argparse.ArgumentParser();a.add_argument('--engine',choices=['baseline','langgraph','pydantic'],required=True);a.add_argument('--scenario',choices=['normal','timeout','return'],default='normal');args=a.parse_args()
    runid=args.engine+'-'+args.scenario+'-v2';outdir=ROOT/'results'/runid;outdir.mkdir(parents=True,exist_ok=True);t=time.perf_counter();report={'engine':args.engine,'scenario':args.scenario,'sample':SAMPLE['sample_id'],'synthetic':True,'local_model':'qwen3:4b','remote_model':'未调用：凭证未配置','human_edits':'none；return场景为脚本注入的审阅退回，不是真实读者','input_sha256':hashlib.sha256(json.dumps(SAMPLE,sort_keys=True).encode()).hexdigest(),'scope':'局部机制试跑；不证明业务价值或端到端生产可靠性','adapter_revision':'v2: 原生schema约束来源ID；4096上下文；顺序运行；no_think','runner_sha256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest()}
    try:
      if args.engine=='baseline': result=request_model('单模型基线',None)
      elif args.engine=='langgraph':
        from typing import TypedDict
        from langgraph.graph import StateGraph,START,END
        from langgraph.checkpoint.sqlite import SqliteSaver
        from langgraph.types import interrupt,Command
        class State(TypedDict,total=False):
          draft:dict;review:dict;final:dict;approved:bool;revision:str
        def extract(state):return {'draft':request_model('证据抽取',None)}
        faults={'remaining':1 if args.scenario=='timeout'else 0}
        def review(state):
          if faults['remaining']:
            faults['remaining']=0
            raise TimeoutError('injected provider-adapter deadline before network; not an observed provider outage')
          return {'review':request_model('独立角色反证审阅；不与生成角色共享评分结论',state['draft'])}
        def gate(state):
          c=checks(state['review'])
          if not c['json_fields_present'] or not c['source_ids_valid']:raise ValueError('artifact blocked: schema or source reference failed')
          answer=interrupt({'task':'review generated artifact','artifact_hash':hashlib.sha256(json.dumps(state['review']).encode()).hexdigest()})
          return {'approved':bool(answer.get('approved')),'revision':answer.get('revision','')}
        def revise(state):return {'review':request_model('按人工退回指令修订，只用原始来源',{'review':state['review'],'feedback':state['revision']})}
        writes=[]
        def export(state):
          artifact=outdir/'review.json';raw=json.dumps(state['review'],ensure_ascii=False,indent=2)+'\n';sha=hashlib.sha256(raw.encode()).hexdigest()
          if not artifact.exists()or hashlib.sha256(artifact.read_bytes()).hexdigest()!=sha:artifact.write_text(raw);writes.append(sha)
          return {'final':state['review']}
        builder=StateGraph(State);builder.add_node('extract',extract);builder.add_node('review',review);builder.add_node('human_gate',gate);builder.add_node('revise',revise);builder.add_node('export',export);builder.add_edge(START,'extract');builder.add_edge('extract','review');builder.add_edge('review','human_gate');builder.add_conditional_edges('human_gate',lambda s:'export'if s['approved']else'revise');builder.add_edge('revise','human_gate');builder.add_edge('export',END)
        # Fresh run IDs prevent an old result being mistaken for new inference.
        config={'configurable':{'thread_id':runid+'-'+str(time.time_ns())}}
        with SqliteSaver.from_conn_string(str(outdir/'checkpoints.sqlite'))as saver:
          graph=builder.compile(checkpointer=saver)
          try:graph.invoke({},config)
          except TimeoutError as e:
            report['fault_injection']=str(e);report['checkpoint_after_error']=bool(graph.get_state(config).values.get('draft'));graph.invoke(None,config)
          report['paused_at_human_gate']=bool(graph.get_state(config).next)
          if args.scenario=='return':
            graph.invoke(Command(resume={'approved':False,'revision':'突出停车限制，删除任何驾驶安全效果与量产暗示'}),config)
            report['revision_preserved']=bool(graph.get_state(config).values.get('revision'))
          state=graph.invoke(Command(resume={'approved':True}),config)
          # completed graph re-entry does not regenerate model calls or repeat export
          before=len(CALLS);graph.invoke(None,config);report['duplicate_model_calls_on_completed_resume']=len(CALLS)-before
          result=state['final'];report['export_writes_this_run']=len(writes);report['extract_calls']=sum(c['role']=='证据抽取'for c in CALLS);report['checkpoint_storage']='local SQLite';report['framework_version']=importlib.metadata.version('langgraph')
      else:
        from pydantic import BaseModel,Field
        from pydantic_ai import Agent,NativeOutput
        from pydantic_ai.models.openai import OpenAIChatModel
        from pydantic_ai.providers.openai import OpenAIProvider
        from typing import Literal
        class Claim(BaseModel):
          text:str;status:Literal['fact','unknown','unsupported'];source_ids:list[Literal['S1','S2','S3','S4','S5']]=Field(min_length=1)
        class Review(BaseModel):
          claims:list[Claim];tradeoff:str;boundary:str;next_test:str
        model=OpenAIChatModel('qwen3:4b',provider=OpenAIProvider(base_url='http://127.0.0.1:11434/v1',api_key='ollama-local-not-secret'))
        agent=Agent(model,output_type=NativeOutput(Review),instructions=PROMPT+' /no_think',model_settings={'temperature':0,'max_tokens':1000,'timeout':60,'extra_body':{'think':False}},retries=1)
        import asyncio
        r=asyncio.run(asyncio.wait_for(agent.run(json.dumps(SAMPLE,ensure_ascii=False)+' /no_think'),timeout=60));result=r.output.model_dump();report['usage']=str(r.usage);report['framework_version']=importlib.metadata.version('pydantic-ai-slim');report['local_typed_output']=True;report['durable_execution']='未部署Temporal/DBOS等后端，不能把本脚本JSON写盘说成框架持久化';report['handoff']='本次只测单Agent类型化输出，跨Agent交接未实测'
      report.update(status='实测受限',local_inference='通过',result=result,checks=checks(result))
      (outdir/'review.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    except Exception as e:report.update(status='实测受限',error=type(e).__name__+': '+str(e))
    report.update(elapsed_s=round(time.perf_counter()-t,3),calls=CALLS)
    (outdir/'trial.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:report[k]for k in ['engine','scenario','status','elapsed_s']},ensure_ascii=False));print('error',report.get('error'));print('checks',report.get('checks'))
if __name__=='__main__':main()
