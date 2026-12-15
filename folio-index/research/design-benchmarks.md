# Folio Index V2：设计规范、组件与动效对标

检查日期：2026-12-13（Asia/Shanghai）。本文件是对当前资料阅读站的设计迁移建议，不是对第三方库运行表现的实测。

## “50”代表什么

5组公开查询分别按Star降序取第一页50条：design-system、component-library、TypeScript animation、accessibility及中文“设计系统”。合并去重为229个候选，选择50个与资料阅读、证据详情、流程演示和可维护性有直接关系的参考。检索方法和原榜入口见[design-search-method.json](design-search-method.json)，每组前20原榜保留在[design-discovery-top20.json](design-discovery-top20.json)。

50的顺序为本站阅读优先级：先关键行为和可访问性，再视觉token，再跨框架对照与动效。不是“全球质量前50”；Star不是质量分。50项均记录当次HEAD和固定SHA下的README，全部仅标“源码或文档可见”。未安装或运行50库，不建议为收集参考而更换本站原生技术栈。

## 五项深读与迁移边界

| 深读原件 | 原件可以确认的机制 | 本站采用条件 | 不应照搬 |
|---|---|---|---|
| [Radix Dialog](https://www.radix-ui.com/primitives/docs/components/dialog)；仓库固定版本见DS-01 | 文档明确模态、标题/说明、焦点约束与Esc关闭 | 案例或工作流详情打开后，键盘留在详情内，关闭回到原触发项；长文先聚焦标题 | 不为此换React；原生dialog也应按同一合同检查 |
| [React Aria FocusScope](https://react-aria.adobe.com/FocusScope)；DS-02 | contain、restoreFocus、autoFocus控制焦点范围、进入和归还 | 主面板更新不打断搜索输入；模态关闭后归还到实际入口，入口消失时选择合理替代项 | 不能只加一个蓝色焦点框就宣称键盘可用 |
| [axe-core README](https://github.com/dequelabs/axe-core)；DS-03 | 自动规则与incomplete人工检查有明确边界 | 每次新界面状态出现后检查；保留未确定项，再做键盘、语义与真实读者检查 | 自动扫描通过不等于WCAG认证；README统计不是本站覆盖率 |
| [Carbon Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview)；DS-04 | 生产性/表达性动效、状态连贯、距离与时长关系 | 高频搜索和列表保持安静；展开详情和确认状态使用短促、可取消的反馈 | 不使用持续漂浮、逐卡片入场和只为装饰的缓动；IBM品牌不迁移 |
| [Motion useReducedMotion](https://motion.dev/docs/react-use-reduced-motion)；DS-05 | 可响应系统偏好，替换位移、关闭视差与背景自动播放 | prefers-reduced-motion开启时，流程步骤直接切换并提供文字状态 | 不为少量CSS过渡引入大依赖；付费Motion+未读取/未采用 |

## 全球一手原则

- [Apple HIG Motion](https://developer.apple.com/design/human-interface-guidelines/motion)：动效有明确目的，可选且可取消，常用控件不增加反复等待；平台特定细节不直接套作Web阈值。
- [W3C APG Modal Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)：Tab/Shift+Tab约束、Esc、进入与返回焦点；长结构内容可先聚焦静态标题，不能因ARIA标签存在就宣称实际模态成立。
- [W3C Images Decision Tree](https://www.w3.org/WAI/tutorials/images/decision-tree/)：复杂图的信息应有页面上的文字等价物；装饰图片用空alt；功能图标应说明动作。
- [Carbon Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview)：在任务路径里确定关键时刻，再评估动效是否帮助理解；资料阅读以生产性动效为主。
- [React Aria FocusScope](https://react-aria.adobe.com/FocusScope)：聚焦、限制与归还属于同一生命周期，应在实际触发入口上测试。

5条原件的结构化来源记录见[design-primary-sources.json](design-primary-sources.json)。它们是适用范围内的参考，不是对本站的认证。

## 先采用哪些可观察细节

1. **把图解变成证据阅读工具。** 每个项目至少一张中文机制图，标题标“机制示意”。图下的文字步骤覆盖相同信息，注明原文入口与固定版本；没有真实界面截图就不伪装截图。
2. **流程演示由用户推进。** 正常执行、模型超时、人工退回分别有可选择分支；上一/下一步有明确名称；状态与文字共同变化。演示不得暗示实际模型已运行。
3. **用渐进披露控制信息量。** 首先给任务和最适合的3个入口，完整20与50仍可展开/搜索。来源、许可、运行证据和边界集中到详情，不能删掉。
4. **模态保持上下文。** 长文聚焦标题，Tab不能跑到背景；Esc退出，返回触发项。关闭后不丢失搜索与筛选。
5. **让动效只回答用户动作。** 本站试行短反馈110–150ms、面板240ms作为测试起点，参考Carbon相应token；不是Apple统一规定或已证实的最佳值。状态立即更新，动画可中断。减少动态时位移、视差、自动播放关闭。
6. **把“去AI味”改为可检查的去模板化。** 不宣称能客观识别AI；检查标题是否解释真实任务、控件是否有实际动作、图片是否承载信息、模块是否重复、是否保留不确定性。真实读者审美和任务测试尚未进行。

更细的“要求→方法→通过条件”见[design-checks.json](design-checks.json)。这些是待本站实测的验收项，不能仅因CSS或属性存在就标通过。

## 公开包边界与未验证

公开文件仅包含自己撰写的分析、元数据与原链接。design-local目录中的完整第三方README只作本地原件检查，不上传网站；仓库许可不自动授权第三方图片与商标。

本轮未运行50仓库、未做跨辅助技术测试、未组织真实读者评审；无法据这些来源承诺“已去AI味”、招聘效果或100倍性能收益。版本、热度和维护状态会变化，采用时需在固定版本上验证。
