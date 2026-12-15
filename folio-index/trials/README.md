# 同题试跑：HMI-SYN-001

输入是五条S1–S5合成脱敏材料，不是用户真实工作经历。`source_ids`用于指出主张出处，来源存在不等于证明主张正确。初版契约没有明确区分这两层，是本次失败原因之一。

已有本机Ollama服务和qwen3:4b；不需要下载新模型。远程API凭证未配置，本次没有远程模型调用。Langflow未安装/启动，不把官方启动指令当业务任务通过。

在包含本trials目录的站点源码根目录执行：

```sh
uv run --python 3.12 --with-requirements trials/requirements.txt python trials/run_trials.py --engine baseline
```

```sh
uv run --python 3.12 --with-requirements trials/requirements.txt python trials/run_trials.py --engine langgraph --scenario timeout
```

```sh
uv run --python 3.12 --with-requirements trials/requirements.txt python trials/run_trials.py --engine langgraph --scenario return
```

```sh
uv run --python 3.12 --with-requirements trials/requirements.txt python trials/run_trials.py --engine pydantic --scenario normal
```

这些命令会真实调用本地模型，可能占用本机算力；不自动调用付费API。运行前确认服务/模型存在。每次按实际包版本与runner hash理解结果，不能只看安装成功。

## 已记录的结果

- `run_trials_v1.py`：初版无原生结构约束。基线15.423s识别过度主张但顶层字段不符；LangGraph抽取成功，故障注入保留SQLite后恢复模型HTTP500；PydanticAI123.132s完成类型化JSON，但来源列表为空。
- `run_trials_v2.py`：增加结构与来源ID约束、4096上下文、no_think并顺序运行。LangGraph超时恢复41.961s、人工退回12.034s完成规则检查，已完成状态重入模型调用0次、最终写入1次。PydanticAI182.179s超时，未取得最终产物。
- `run_trials.py`：与v2同机制，但Pydantic分支改显式async总等待60s，避免SDK多次重试拉长等待。该等待封装尚未再做模型调用复验；不能把未来复现命令当已通过记录。

所有结果是单个合成样本。v1/v2同时改了schema、提示、上下文与运行顺序；存在冷暖启动、共享本机负载和初版契约歧义，不能作框架间速度/质量因果比较。规则检查只覆盖字段、ID存在、部分边界词，不证明全部设计判断正确。

超时故障是provider适配层在网络请求前的受控注入，不是观察到真实模型超时；另有实际HTTP500与ModelTimeoutError，分别保留。人工退回是脚本提供的合成审阅意见，不是真实读者评审。

LangGraph本次使用真实SQLite写盘，但故障恢复与退回发生在同一进程重入；完整跨进程失败恢复、真实远程调用、多个不同模型独立审阅及外部副作用恰好一次仍未验证。PydanticAI没有部署外部durable引擎，本任务写JSON不等于框架原生恢复通过。

运行会在`results/`写新记录与SQLite。请在自己的隔离副本运行，避免覆盖本包保存的历史结果；历史结果供审计，不作为今后每次必然成功的保证。
