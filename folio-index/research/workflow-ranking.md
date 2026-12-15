# AI工作流排名与逐项图解

2026-12-13。文档适配分；Stars只同分参考；每项图是机制示意，不是真实运行截图。


## 1. langchain-ai/langgraph · 96.0分

[GitHub](https://github.com/langchain-ai/langgraph) · 核验SHA `288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db` · 源码或文档可见

优先移植持久检查点与幂等节点：材料hash不变时复用已完成抽取，只重跑被退回的步骤。

```mermaid

flowchart LR
  n0["材料快照"]
  n1["抽取节点"]
  n2["反证节点"]
  n3["人工interrupt"]
  n4["修订与导出"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4
  n3 -->|"退回重跑局部"| n2

```

客户端：Python/Node进程在本机；界面需要自建或另接Studio

推理：各节点可调用本机Ollama或远端API，位置由节点配置决定

交接：状态字段、子图与Command/条件边显式交接

数据：本机SQLite可作开发检查点；产物写版本化文件；托管服务另算

边界：持久恢复必须选SQLite/Postgres等持久后端；InMemorySaver进程重启会丢失。interrupt之前的副作用必须幂等，恢复不等于恰好一次。

```sh

uv run --python 3.12 --with-requirements trials/requirements.txt python trials/run_trials.py --engine langgraph --scenario timeout

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：本任务适配脚本，须与trials目录一同使用；由主任务补齐实测

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 2. langflow-ai/langflow · 92分

[GitHub](https://github.com/langflow-ai/langflow) · 核验SHA `cd11f71272941a78ba40f7139026988d90a47eaf` · 源码或文档可见

把模型选择、参数、每步输出放在可见画布；将同一流程导出JSON入Git，避免只留一张截图。

```mermaid

flowchart LR
  n0["文件/Chat Input"]
  n1["Prompt Template"]
  n2["本地/远程Language Model"]
  n3["Agent评审"]
  n4["Chat Output与JSON导出"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4

```

客户端：macOS/Windows Desktop，或本机Python服务加浏览器

推理：Language Model可选Ollama、OpenAI Compatible或远程服务；客户端本地不保证推理本地

交接：连线、Agent工具和A2A组件交接；API提供session_id

数据：流定义、消息与服务数据库由部署配置存储；导出JSON另做版本化

边界：已查到运行API、会话与观测，不据此推断任何节点都能跨进程断点续跑；生产恢复与副作用去重须另测。官方包需认证，不能用旧版auto-login教程。

```sh

uvx --python 3.12 langflow run --host 127.0.0.1

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 3. pydantic/pydantic-ai · 92.0分

[GitHub](https://github.com/pydantic/pydantic-ai) · 核验SHA `a710693104df41d7b9ba1459b243667735b9641b` · 源码或文档可见

把“证据、未知、修改建议、引用ID”定义成输出schema，非法或缺证据的结果先拒绝，再交给人工。

```mermaid

flowchart LR
  n0["案例材料"]
  n1["类型化抽取Agent"]
  n2["独立审阅Agent"]
  n3["schema与证据校验"]
  n4["人工修改后导出"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4
  n3 -->|"不合格重试"| n1

```

客户端：Python SDK/Harness在本机，CLI或自建客户端

推理：Ollama适配器调用本地服务；其他Provider走远端API

交接：Agent-as-tool、程序化委派或显式图；不是默认多Agent

数据：消息由应用保存；Harness StepPersistence或外部durable engine保存步骤；产物独立目录

边界：基础Agent.run不自动获得跨进程恢复。StepPersistence是Harness能力；Temporal/DBOS等是额外运行后端。结构校验通过不等于证据真实。

```sh

uv run --python 3.12 --with-requirements trials/requirements.txt python trials/run_trials.py --engine pydantic --scenario normal

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：本任务适配脚本，须与trials目录一同使用；由主任务补齐实测

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 4. agno-agi/agno · 91.0分

[GitHub](https://github.com/agno-agi/agno) · 核验SHA `e699dd45f12f5f54b4570b9571e353c45611db53` · 源码或文档可见

移植Idempotency-Key、attempt fencing与模型重试/队列重试分离，防止超时后重复覆盖产物。

```mermaid

flowchart LR
  n0["材料与幂等键"]
  n1["抽取Team"]
  n2["反证Workflow"]
  n3["人工暂停"]
  n4["持久run与产物"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4
  n2 -->|"受预算约束重试"| n2

```

客户端：本机Python/AgentOS服务，浏览器或API作客户端

推理：本地/远端模型由Provider设置

交接：Team协作与显式Workflow步骤

数据：会话数据库保存run；durable queue需支持契约的Postgres/Redis等，产物存储自行设定

边界：官方Durable Queue默认max_attempts=1，崩溃明确失败而非自动重跑；提高次数可能重复工具副作用。不能拿默认SQLite会话存储冒充durable queue。

```sh

uv run --with agno python -c "import agno; print(agno.__file__)"

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 5. run-llama/llama-agents · 91.0分

[GitHub](https://github.com/run-llama/llama-agents) · 核验SHA `996c99429fed0e52b4e947c6f619eb30c1d6431f` · 源码或文档可见

用类型化事件连接证据抽取与审阅，先作为脚本嵌入既有项目，确有需要再加服务与协调后端。

```mermaid

flowchart LR
  n0["文档事件"]
  n1["抽取step"]
  n2["校验step"]
  n3["HumanResponse事件"]
  n4["报告StopEvent"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4
  n2 -->|"补证事件"| n1

```

客户端：本机Python库，或本机WorkflowServer加客户端

推理：模型集成决定Ollama/远端API；工作流库本身不提供推理

交接：步骤发出/消费事件，分支与循环显式

数据：Context/状态可文件保存恢复或接数据库；服务版另有持久配置

边界：旧名workflows-py已重定向llama-agents；LlamaParse等云文档服务不属于本机免费默认能力。持久协调和基础库要分开。

```sh

uv run --with llama-index-workflows python -c "from workflows import Workflow; print(Workflow.__name__)"

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 6. microsoft/agent-framework · 91.0分

[GitHub](https://github.com/microsoft/agent-framework) · 核验SHA `b9385bb774ec1d3a19d736606c38618cc4c75f21` · 源码或文档可见

把设计研究者、反证者与交付者建成明确executor，交接只传所需证据包与版本号。

```mermaid

flowchart LR
  n0["案例输入"]
  n1["Sequential抽取"]
  n2["Concurrent反证"]
  n3["Human-in-loop"]
  n4["交付executor"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4

```

客户端：本机Python/.NET进程；DevUI或自建客户端

推理：Provider决定本地或远程，OpenAI兼容端点须验证功能支持

交接：executor图和handoff/group模式

数据：持久后端与会话存储需配置；Azure durable扩展属于另外部署选择

边界：基础包、实验lab包和Durable扩展的能力不同；不能把Azure托管样例当作零配置本机可用。

```sh

uv run --with agent-framework python -c "import agent_framework; print(agent_framework.__file__)"

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 7. mastra-ai/mastra · 90.0分

[GitHub](https://github.com/mastra-ai/mastra) · 核验SHA `1c97f4e823ea0df241ac136142205e035b0cc820` · 源码或文档可见

把退回理由、被退回step、输入版本与resumeSchema一起保存，审阅后只恢复该步骤。

```mermaid

flowchart LR
  n0["案例输入"]
  n1["证据Agent"]
  n2["并行质疑"]
  n3["suspend评审"]
  n4["按step resume"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4

```

客户端：本机Node/TypeScript与Mastra Studio，本地开发界面

推理：模型Provider/兼容路由决定推理位置

交接：Agent工具与图步骤、显式条件和并行分支

数据：配置的storage保存memory与workflow snapshot；导出文件由应用管理

边界：核心Apache-2.0，ee目录适用企业许可。持久恢复依赖正确storage；不能只调用suspend就宣称能跨重启恢复。

```sh

npm create mastra@latest folio-review -- --llm openai

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 8. crewAIInc/crewAI · 89.0分

[GitHub](https://github.com/crewAIInc/crewAI) · 核验SHA `a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150` · 源码或文档可见

先用Flow固定预算与状态，再让Crew处理开放判断；避免只靠角色prompt决定是否完成。

```mermaid

flowchart LR
  n0["材料状态"]
  n1["研究Crew"]
  n2["反证Crew"]
  n3["Flow人工关口"]
  n4["导出任务"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4

```

客户端：本机Python CLI/Flow运行；可另接管理平台

推理：每角色可接Ollama/LM Studio或远程LLM

交接：Crew任务上下文、工具、Flow状态交接

数据：本地输出目录及持久配置保存状态；企业托管观测另算

边界：多Agent可能放大同源偏差；未运行任务不能由Crew数量或角色名证明。人类验收与外部证据仍须独立。

```sh

uvx crewai create crew folio_review

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 9. deepset-ai/haystack · 87.0分

[GitHub](https://github.com/deepset-ai/haystack) · 核验SHA `ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72` · 源码或文档可见

先固定证据检索与引用ID，再把生成结果交给validator；失败返回检索或补证而非直接美化文案。

```mermaid

flowchart LR
  n0["材料与引用ID"]
  n1["DocumentStore检索"]
  n2["生成组件"]
  n3["Validator/Router"]
  n4["证据化评审包"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4
  n3 -->|"证据不足"| n1

```

客户端：本机Python Pipeline；Hayhooks可暴露REST/MCP

推理：模型组件/Ollama集成或远端服务

交接：typed组件输入输出与路由、Agent工具

数据：DocumentStore和日志由所选集成保存；Pipeline定义可序列化，进程中间状态恢复需另核

边界：序列化Pipeline定义不等于持久化每次run检查点；复杂恢复需显式设计。更适合证据RAG而非开箱作品集编辑器。

```sh

uv run --with haystack-ai python -c "from haystack import Pipeline; print(Pipeline.__name__)"

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 10. n8n-io/n8n · 86.0分

[GitHub](https://github.com/n8n-io/n8n) · 核验SHA `62f9362faa80d5e1bc160641f6c78eebc75050ef` · 源码或文档可见

移植执行ID、Wait人工回执、Error Workflow；写入产物前以材料hash/runId检查重复。

```mermaid

flowchart LR
  n0["本地文件触发"]
  n1["抽取模型节点"]
  n2["反证与IF"]
  n3["Wait人工回执"]
  n4["幂等写出"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4
  n2 -->|"Error Workflow"| n2

```

客户端：本机Docker/Node服务加浏览器编辑器

推理：Ollama本地或远端模型节点/HTTP；自托管不等于所有连接器本地

交接：节点数据、子工作流与AI Agent工具交接

数据：持久volume与数据库保存配置/执行记录；原文件路径/二进制存储另设

边界：Sustainable Use与Enterprise为fair-code/源码可见许可，非普通MIT。retry可能从前面重做，外部写入必须幂等；本次不发送邮件或消息。

```sh

docker run --rm -it -p 127.0.0.1:5678:5678 -v folio_n8n:/home/node/.n8n docker.n8n.io/n8nio/n8n

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 11. langgenius/dify · 85.0分

[GitHub](https://github.com/langgenius/dify) · 核验SHA `1e17da8bd1b4d160431a9d9cee933c7acf0b91d5` · 源码或文档可见

把“已证实/自述/未知”抽取为变量，证据缺口驱动分支，保留DSL和运行日志。

```mermaid

flowchart LR
  n0["材料/知识"]
  n1["结构化LLM抽取"]
  n2["条件判断缺口"]
  n3["反证Agent"]
  n4["DSL与结果输出"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4
  n2 -->|"补证分支"| n1

```

客户端：本机Docker Compose服务加浏览器工作台

推理：LLM插件可接本机Ollama/远端Provider，实际endpoint须核查

交接：工作流变量、条件与Agent节点；DSL导出流程

数据：本机挂载数据库/对象存储/向量库保存知识与运行信息

边界：Dify许可基于Apache-2.0附额外条件；多租户商用与品牌等须读LICENSE。容器较重；日志/DSL不自动证明跨重启从中间节点续跑。

```sh

git clone https://github.com/langgenius/dify.git folio-dify && cd folio-dify/docker && cp .env.example .env && docker compose up -d

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 12. openai/openai-agents-python · 85.0分

[GitHub](https://github.com/openai/openai-agents-python) · 核验SHA `f997fdc44f9a99b6c41d5b75ea59620100144c58` · 源码或文档可见

用handoff明确移交“引用ID+职责+预算”，让反证Agent只检查主张，不自由改写全部材料。

```mermaid

flowchart LR
  n0["脱敏材料"]
  n1["抽取Agent"]
  n2["handoff审阅Agent"]
  n3["工具批准"]
  n4["报告RunResult"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4

```

客户端：本机Python Runner/自建客户端

推理：默认OpenAI；其他Provider通过兼容模型适配，Ollama功能支持另测

交接：agents-as-tools或handoff；两种交接语义不同

数据：Session backend保存历史；RunState序列化/审批恢复由应用保存，产物目录另设

边界：默认追踪可向远端发送运行信息，处理敏感材料前需配置；本次只用脱敏fixture。Session历史不等于任意副作用可安全重放。

```sh

uv run --with openai-agents python -c "from agents import Agent; print(Agent.__name__)"

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 13. simstudioai/sim · 84.0分

[GitHub](https://github.com/simstudioai/sim) · 核验SHA `e5d924cfa697a32cdd27ab006b1923877afa5528` · 源码或文档可见

保留画布、变量和运行产物之间的对应关系，把业务动作做成可检查节点。

```mermaid

flowchart LR
  n0["案例表单"]
  n1["知识/证据块"]
  n2["Agent评审块"]
  n3["条件与人工输入"]
  n4["运行日志和产物"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4

```

客户端：本机Node+Docker Compose服务，浏览器工作台

推理：连接器和模型端点决定推理所在位置；本机LLM集成须按文档配置

交接：画布节点/Agent工具与条件分支

数据：Compose服务的数据库/存储保存工作区、知识与日志，产物导出另设

边界：npx sim-setup需要Node20+、Docker并会生成.env；客户端本地不保证数据全留本地。恢复语义未实测。

```sh

npx sim-setup

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 14. activepieces/activepieces · 83.0分

[GitHub](https://github.com/activepieces/activepieces) · 核验SHA `33e195969a6b7176762880d9706a4a51d302a4d0` · 源码或文档可见

把人工审阅做成明确表单输入而非聊天“差不多了”，保存拒绝理由与下一版输入。

```mermaid

flowchart LR
  n0["Form案例输入"]
  n1["抽取Piece"]
  n2["反证步骤"]
  n3["Approval表单"]
  n4["版本化文件"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4

```

客户端：本机Docker服务和浏览器Builder

推理：AI Piece/HTTP连接选择本地兼容端点或远端Provider，具体Piece兼容性待试

交接：Piece步骤数据、分支和子流程交接

数据：数据库/volume保存流程与运行；文件存储随部署配置

边界：社区版MIT、企业部分商业许可；不要由社区README推断所有治理功能免费。超时重试仍需验证写入幂等。

```sh

git clone https://github.com/activepieces/activepieces.git folio-activepieces

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 15. Mintplex-Labs/anything-llm · 79.0分

[GitHub](https://github.com/Mintplex-Labs/anything-llm) · 核验SHA `53ac2230e3c7d90cc66c7cb31a61bab70862bda9` · 源码或文档可见

用一个受控工作区放脱敏证据，资料与对话关联；先做单Agent检索基线再决定是否多Agent。

```mermaid

flowchart LR
  n0["本地Workspace材料"]
  n1["检索证据"]
  n2["单Agent工具"]
  n3["人工核查"]
  n4["导出报告"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4

```

客户端：macOS/Windows/Linux Desktop或本机Docker浏览器

推理：Provider可选Ollama等本地服务或远端模型

交接：工作区RAG与Agent技能；不是原生图式多Agent调度器

数据：本地存储目录/数据库与向量库；外接Provider仍可能离机

边界：适合收材料和检索基线，复杂检查点、退回局部恢复与独立反证须另建；不因Desktop就声明全部数据不出设备。

```sh

git clone https://github.com/Mintplex-Labs/anything-llm.git folio-anythingllm

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 16. letta-ai/letta-code · 79.0分

[GitHub](https://github.com/letta-ai/letta-code) · 核验SHA `1c67902208f17ddf23f78106b936e353a30b6a85` · 源码或文档可见

把可复用的领域约束与用户决策写进版本化memory，而不是每轮重复粘贴大上下文。

```mermaid

flowchart LR
  n0["案例文件"]
  n1["主Agent与MemFS"]
  n2["background subagent"]
  n3["人工纠偏memory"]
  n4["交付与上下文版本"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4

```

客户端：本机CLI/App Server；也有云/网页客户端

推理：/connect配置Provider；/model手动换模型，本地backend与本地推理是两件事

交接：内置background subagents与其他Agent调用

数据：local/cloud backend决定记忆身份会话位置；MemFS可关联自选Git仓库

边界：默认Letta Cloud；必须明确选backend local。原letta仓库主分支已迁移，不能用旧V1服务器教程代表现版。持久记忆不保证判断正确。

```sh

npx @letta-ai/letta-code

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 17. inkeep/agents · 79.0分

[GitHub](https://github.com/inkeep/agents) · 核验SHA `811e37b97bb603294d56fb41c272fd9f180ad9e4` · 源码或文档可见

从可视化编辑和代码配置双向同步借鉴，避免评审流程只活在一个客户端中。

```mermaid

flowchart LR
  n0["案例输入"]
  n1["Visual/SDK同一配置"]
  n2["Sub Agent反证"]
  n3["MCP工具校验"]
  n4["Trace与报告"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4

```

客户端：本机Node/API+管理UI，或自托管Docker

推理：Vercel AI SDK Provider决定远端或兼容本地端点，后者待具体配置验证

交接：Agent默认子Agent、工具与CanUse关系

数据：agents-api保存配置/对话状态并发OTel，数据库与追踪后端由部署选择

边界：ELv2加Supplemental Terms，不能称MIT或无条件商用；trace不自动证明持久恢复，接口与数据库部署成本需算。

```sh

git clone https://github.com/inkeep/agents.git folio-inkeep

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 18. huggingface/smolagents · 75.0分

[GitHub](https://github.com/huggingface/smolagents) · 核验SHA `cc4678498680a31d22755137c40b4d62e78c2ff1` · 源码或文档可见

小规模借用可检查的工具调用与沙箱执行，避免为一个案例先搭庞大平台。

```mermaid

flowchart LR
  n0["脱敏材料"]
  n1["CodeAgent"]
  n2["受限证据工具"]
  n3["Managed反证Agent"]
  n4["人工检查报告"]
  n0 --> n1
  n1 --> n2
  n1 --> n3
  n3 --> n4

```

客户端：本机Python库/脚本客户端

推理：Ollama/Transformers本地或LiteLLM/API远程

交接：工具调用及managed agents委派

数据：运行日志/Agent保存接口可导出；跨进程durable恢复需额外实现

边界：执行生成代码必须限制工作目录和工具；轻量不等于具备持久恢复。脱敏、只读工具基线优先。

```sh

uv run --with "smolagents[toolkit]" python -c "from smolagents import CodeAgent; print(CodeAgent.__name__)"

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 19. OpenHands/OpenHands · 71.0分

[GitHub](https://github.com/OpenHands/OpenHands) · 核验SHA `720355c9b4bab9f5b9ffad5f133d886819f193c8` · 源码或文档可见

用于把已确定的案例网页改进落到代码与测试，工作区只挂授权副本，审查diff后交付。

```mermaid

flowchart LR
  n0["案例网站副本"]
  n1["Agent Canvas任务"]
  n2["沙箱读/改/测试"]
  n3["人工审diff"]
  n4["保留产物"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4

```

客户端：本机Node Agent Canvas，可选Docker conversation runtime

推理：连接的LLM Provider决定推理位置，本地兼容模型需另测

交接：Agent工具/会话工作区；不把自动编码直接等同设计评审群组

数据：每会话workspace与persisted state；容器/主机volume配置决定保留位置

边界：执行权限与文件写入面较大，仅对隔离副本；本样题的设计证据审核适配成本高，因此排序靠后。企业目录许可须按实际使用查。

```sh

npx @openhands/agent-canvas

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。

## 20. open-webui/open-webui · 69.0分

[GitHub](https://github.com/open-webui/open-webui) · 核验SHA `f8e9e6cef585b4bb83029d717ac4bef47ddb2a28` · 源码或文档可见

把它作为本地/远端单模型比较入口，复用同一材料和prompt，不把聊天界面自动当调度系统。

```mermaid

flowchart LR
  n0["相同案例材料"]
  n1["模型菜单对照"]
  n2["单模型回答"]
  n3["人工反证"]
  n4["导出对话"]
  n0 --> n1
  n1 --> n2
  n2 --> n3
  n3 --> n4

```

客户端：本机Python/Docker服务+浏览器

推理：Ollama本地或OpenAI兼容远程端点

交接：工具/Functions/Pipelines扩展；多Agent与自动路由需要自定义

数据：本地DATA_DIR数据库和文件；远端模型请求仍可离机

边界：Open WebUI License含品牌保留条件，历史代码许可分层。对话持久化不等于业务节点检查点；适合作为基线客户端。

```sh

DATA_DIR=./folio-open-webui uvx --python 3.12 open-webui@latest serve --host 127.0.0.1

```

输入：trials/sample.json：虚构座舱空调案例、来源ID S1–S5、未证实的效果主张；不是用户真实经历

动作：把相同材料和证据schema接入抽取→反证→人工退回→修订导出；先单模型再接本地/远程两个Provider。将模型ID、输入hash、runId和步骤输出写日志。

通过：S1–S5引用存在；未证实效果保持未知；JSON结构通过；人工退回只改指定段；超时后保留已完成产物且没有重复最终写入。

入口层级：官方启动/SDK环境入口，之后按action配置样题

未验证：凭证和服务先就绪；启动或import成功不算业务样题通过。命令未全部实跑，未锁定的包启动命令须按README固定版本再用于长期比较。
