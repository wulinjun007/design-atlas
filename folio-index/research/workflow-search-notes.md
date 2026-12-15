# 工作流检索与评价边界

日期：2026-12-13 Asia/Shanghai。现网站的原431条作品集来源日期不由本次工作流研究更新。

## 新检索与原榜

- `agent workflow local ollama in:description archived:false fork:false`：390命中，Star降序第一页20条。[原榜](https://github.com/search?q=agent+workflow+local+ollama+in%3Adescription+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc)。
- `multi-agent workflow in:description archived:false fork:false`：11229命中，Star降序第一页20条。[原榜](https://github.com/search?q=multi-agent+workflow+in%3Adescription+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc)。
- `智能体 工作流 in:description archived:false fork:false`：672命中，Star降序第一页20条。[原榜](https://github.com/search?q=%E6%99%BA%E8%83%BD%E4%BD%93+%E5%B7%A5%E4%BD%9C%E6%B5%81+in%3Adescription+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc)。
- `portfolio case study review agent in:readme archived:false fork:false`：18009命中，Star降序第一页20条。[原榜](https://github.com/search?q=portfolio+case+study+review+agent+in%3Areadme+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc)。
- `workflow llm in:description archived:false fork:false`：14137命中，Star降序第一页20条。[原榜](https://github.com/search?q=workflow+llm+in%3Adescription+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc)。

代码与topic定向检索见workflow-code-topic-search.json。定向主仓库补充来自本任务已知官方生态与官方文档入口；每个主仓库本次重新读取commit、README和许可，未把记忆中的能力当当前验证。

## 纳入和排除
纳入能在本机运行客户端/服务/SDK，且能承接材料处理、模型连接、Agent/工作流或交付的主仓库。通用框架明确其适配步骤；不是现成“作品集自动生成器”。原始搜索范围较宽，金融portfolio、纯产品展示、源码私有、只提供观测而不执行流程的项目不进入这20个主候选。

FlowiseAI/Flowise本次API为archived=true，排除新部署推荐；letta-ai/letta迁移到letta-code、workflows-py重定向llama-agents，别名不重复。

## 校准与留出复查
这是内部文档评价校准，非外部专家标注：正例LangGraph明确checkpointer/interrupt；反例OpenWebUI的多模型菜单不能作为自动任务路由；持久性反例InMemorySaver不能跨进程；许可反例n8n不能标普通MIT；留出Agno Durable Queue明确默认max_attempts=1，不能把队列支持说成自动恰好一次。三类能力（选模型、按任务路由、多Agent）逐条分开。

## 权重变化

- original：langchain-ai/langgraph, langflow-ai/langflow, pydantic/pydantic-ai
- business_more：langchain-ai/langgraph, langflow-ai/langflow, agno-agi/agno
- recovery_more：langchain-ai/langgraph, agno-agi/agno, run-llama/llama-agents
- hybrid_more：langflow-ai/langflow, langchain-ai/langgraph, pydantic/pydantic-ai
- maintenance_more：langchain-ai/langgraph, pydantic/pydantic-ai, langflow-ai/langflow

这些分数是任务条件下的研究者判断，不是性能测量。首选只是优先试跑；合理权重变化会改变相近候选，不能从1次模型故障推断框架永久优劣。

## 截图与真实运行
每项提供中文机制图nodes/edges和Mermaid；目前本研究代理没有截取20个真实界面，因此只标“机制示意”。官方README/文档可能含界面演示，未将它们冒充本机实测截图。全量候选的证据等级为源码或文档可见，前3实测另用runtime_validation和trials日志记录。

主任务反馈本机Ollama已有qwen3:4b，无远程API key且Docker未运行。前3必须分别报告本地推理、远程调用、Agent交接、超时恢复和人工退回，不能统称通过。

## 可复制试跑入口的实际层级
WF-01/WF-03命令使用本任务trials/run_trials.py；其他条目主要给官方启动/SDK入口，随后按trial.action与copy_instruction配置同一业务流程。启动、import或clone成功均不等于业务样题通过。所有条目均给输入、动作、通过条件、未验证项，拒绝编造20个已测工作流。

## 最值得借用的一项机制
首先借用“材料hash + 步骤版本 + 持久checkpoint + 人工退回只重跑局部 + 幂等最终写入”。此机制可以放进现有工作台，不需要安装20个框架。是否值得换平台应以同一fixture相对于单模型基线的质量、人工改动、耗时和恢复测试决定。

## 公开包白名单
建议发布workflows.json、workflow-ranking.csv/md、workflow-sensitivity.json、本说明与适当精简搜索日志。workflow-primary/下的20份完整第三方README仅本地研究原件，不随站公开；原始API响应不需要上传。

