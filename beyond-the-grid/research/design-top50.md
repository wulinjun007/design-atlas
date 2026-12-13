# 交互作品集图鉴：GitHub 设计系统前 50 与动效基准

> 核对日期：2026-12-13（Asia/Shanghai）。本文件服务于 [Beyond the Grid](../index.html) 的本轮优化；它是候选发现和设计判断记录，不把 Star 当作质量、适配性或授权证明。

## 口径与原榜

- **已批准基线**：现有站为无框架静态网页，14 个原创站点截图、5 个 GitHub 项目，桌面和手机 QA 已有 [记录](../qa/evidence.json)。本报告只读检查现有页面和截图，不修改网站。
- **新查询**：GitHub Search API，`q=topic:design-system`、`sort=stars`、`order=desc`、`per_page=50`。执行：`gh api -X GET search/repositories -f q='topic:design-system' -f sort=stars -f order=desc -f per_page=50`。[GitHub 网页原榜](https://github.com/search?q=topic%3Adesign-system&type=repositories&s=stars&o=desc) · [API 原榜](https://api.github.com/search/repositories?q=topic%3Adesign-system&sort=stars&order=desc&per_page=50)。此次 API 返回总命中 10987，截取前 50；`incomplete_results=false`。
- **限制**：主题标签由仓库维护者设置，包含后端 system design、Agent 技能、归档库与复古模仿，并漏掉未打标签的优秀设计系统。下表保持 API 原序，不按主观质量重排；`Star` 是查询时快照，之后会变。

| # | 原榜仓库 | Star | 与此静态图鉴的适用性 |
|---:|---|---:|---|
| 1 | [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) | 380,238 | 低：后端架构，非界面规范 |
| 2 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 139,861 | 中：品牌 DESIGN.md 索引，需核原件 |
| 3 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 128,812 | 中：视觉检查流程，非质量证据 |
| 4 | [mui/material-ui](https://github.com/mui/material-ui) | 99,484 | 低：React Material 组件，当前站无需求 |
| 5 | [saadeghi/daisyui](https://github.com/saadeghi/daisyui) | 43,192 | 低：Tailwind 组件，风格不适配 |
| 6 | [chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui) | 40,796 | 低：React SaaS 组件 |
| 7 | [onlook-dev/onlook](https://github.com/onlook-dev/onlook) | 28,300 | 低：可视开发工具，不是站点规范 |
| 8 | [pedronauck/docz](https://github.com/pedronauck/docz) | 23,551 | 低：文档工具 |
| 9 | [gztchan/awesome-design](https://github.com/gztchan/awesome-design) | 17,899 | 低：设计资源聚合 |
| 10 | [stenciljs/core](https://github.com/stenciljs/core) | 13,168 | 中：Web Component 架构参考 |
| 11 | [primer/css](https://github.com/primer/css) | 13,068 | 高：字体、色彩、间距基础 |
| 12 | [markmead/hyperui](https://github.com/markmead/hyperui) | 12,294 | 低：Tailwind 成品组件 |
| 13 | [jdan/98.css](https://github.com/jdan/98.css) | 11,670 | 低：Win98 复古样式 |
| 14 | [mui/base-ui](https://github.com/mui/base-ui) | 11,629 | 高：无样式可访问组件 |
| 15 | [material-components/material-web](https://github.com/material-components/material-web) | 11,537 | 低：Material Web 组件 |
| 16 | [DouyinFE/semi-design](https://github.com/DouyinFE/semi-design) | 10,714 | 低：React 业务组件 |
| 17 | [akveo/react-native-ui-kitten](https://github.com/akveo/react-native-ui-kitten) | 10,670 | 低：React Native 组件 |
| 18 | [carbon-design-system/carbon](https://github.com/carbon-design-system/carbon) | 9,691 | 高：动效与系统性规范 |
| 19 | [themesberg/flowbite](https://github.com/themesberg/flowbite) | 9,415 | 低：Tailwind 组件 |
| 20 | [nuejs/nue](https://github.com/nuejs/nue) | 8,799 | 低：网站框架 |
| 21 | [grommet/grommet](https://github.com/grommet/grommet) | 8,350 | 中：响应式与无障碍 |
| 22 | [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) | 8,026 | 中：非官方 Apple 检查清单 |
| 23 | [rebassjs/rebass](https://github.com/rebassjs/rebass) | 7,896 | 低：旧 React 原语 |
| 24 | [react95-io/React95](https://github.com/react95-io/React95) | 7,310 | 低：Win95 视觉 |
| 25 | [unovue/reka-ui](https://github.com/unovue/reka-ui) | 7,005 | 中：无样式可访问组件 |
| 26 | [elastic/eui](https://github.com/elastic/eui) | 6,389 | 中：数据密集界面规范 |
| 27 | [vmware-archive/clarity](https://github.com/vmware-archive/clarity) | 6,380 | 低：归档仓库 |
| 28 | [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft) | 6,322 | 中：滚动动效检查流程 |
| 29 | [chakra-ui/panda](https://github.com/chakra-ui/panda) | 6,273 | 低：CSS-in-JS 工具 |
| 30 | [Shopify/polaris-react-archive](https://github.com/Shopify/polaris-react-archive) | 6,144 | 低：已弃用归档 |
| 31 | [Appllama/appllama-skills](https://github.com/Appllama/appllama-skills) | 6,105 | 低：Agent 技能集合 |
| 32 | [skeletonlabs/skeleton](https://github.com/skeletonlabs/skeleton) | 6,100 | 低：Tailwind 设计系统 |
| 33 | [basscss/basscss](https://github.com/basscss/basscss) | 5,895 | 低：工具 CSS |
| 34 | [arco-design/arco-design](https://github.com/arco-design/arco-design) | 5,789 | 低：React 组件 |
| 35 | [chakra-ui/ark](https://github.com/chakra-ui/ark) | 5,510 | 中：可访问组件状态机 |
| 36 | [system-ui/theme-ui](https://github.com/system-ui/theme-ui) | 5,411 | 中：约束式主题 |
| 37 | [gluestack/gluestack-ui](https://github.com/gluestack/gluestack-ui) | 5,388 | 低：跨平台组件 |
| 38 | [Manavarya09/design-extract](https://github.com/Manavarya09/design-extract) | 5,317 | 中：提取工具，防止照搬 |
| 39 | [VoltAgent/awesome-claude-design](https://github.com/VoltAgent/awesome-claude-design) | 4,847 | 低：提示文件聚合 |
| 40 | [alibaba-fusion/next](https://github.com/alibaba-fusion/next) | 4,680 | 低：React 组件 |
| 41 | [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui) | 4,575 | 中：差异化方向检查 |
| 42 | [geist-org/geist-ui](https://github.com/geist-org/geist-ui) | 4,541 | 中：简洁系统视觉 |
| 43 | [pinterest/gestalt](https://github.com/pinterest/gestalt) | 4,388 | 低：Pinterest React 组件 |
| 44 | [dembrandt/dembrandt](https://github.com/dembrandt/dembrandt) | 4,186 | 中：提取工具，防止照搬 |
| 45 | [bergside/awesome-design-skills](https://github.com/bergside/awesome-design-skills) | 4,035 | 低：技能聚合 |
| 46 | [sakofchit/system.css](https://github.com/sakofchit/system.css) | 3,955 | 低：旧版 Apple 模仿 |
| 47 | [primer/react](https://github.com/primer/react) | 3,954 | 中：Primer React 实现 |
| 48 | [youneslaaroussi/ui-buttons](https://github.com/youneslaaroussi/ui-buttons) | 3,879 | 低：按钮样式集合 |
| 49 | [shadcn-ui/lint](https://github.com/shadcn-ui/lint) | 3,853 | 中：设计规则静态检查 |
| 50 | [React95/React95](https://github.com/React95/React95) | 3,851 | 低：Win95 样式重复 |

## 深看 5 个：借行为和约束，不搬外观

以下 SHA 是 2026-12-13 查询时分支 HEAD，用于固定本次阅读版本，不表示稳定发行版；本轮核对层级为**仓库与官方文档可见**，没有将这些组件安装进本网站，也没有实测它们在本站的性能。

| 基准、版本与许可 | 一手依据 | 本站可借鉴的具体做法 | 不宜照搬的部分 |
|---|---|---|---|
| [Primer CSS](https://github.com/primer/css/tree/267137cfb1b574abeab0b3d151ca70588640c0b5) · `267137c` · [MIT](https://github.com/primer/css/blob/main/LICENSE) | [Primer 设计原则](https://primer.style/product/contribute/design/)要求先审查相似模式和使用情境；[字体基础](https://primer.style/product/getting-started/foundations/typography/)用 `rem`、相对行高与清楚层级。 | 把本站散落的字体、间距、颜色、交互状态集中为少量语义 tokens；用真正的“截图状态／原站／来源”层级统一卡片、弹窗与页脚。复核 200% 放大与行长。 | GitHub 产品界面的配色、组件外形和密度；本站是图像研究，不是 GitHub 管理后台。 |
| [Base UI](https://github.com/mui/base-ui/tree/19b7d18e0f9c7eade1a13db9e14c1a0ac218af6d) · `19b7d18` · [MIT](https://github.com/mui/base-ui/blob/master/LICENSE) | [官方 Dialog 文档](https://base-ui.com/react/components/dialog)明确 modal 中焦点限制、关闭控件、初始/返回焦点的行为。 | 用它作为**行为验收**：键盘打开案例弹窗后焦点进入弹窗；Tab 不跑到背景；Escape 和可见关闭按钮均可关闭；焦点回到原触发项。现有原生 `<dialog>` 可以完成，无需为此改成 React。 | 直接安装整个 React 组件库；会改变本站轻量静态架构，且无额外内容价值。 |
| [Carbon](https://github.com/carbon-design-system/carbon/tree/12aca42f07552e103fb8923144773aeadcf937bd) · `12aca42` · [Apache-2.0](https://github.com/carbon-design-system/carbon/blob/main/LICENSE) | [官方 Motion 基础](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview/)区分频繁任务的 productive motion 与关键时刻的 expressive motion，并提供曲线、时长与减弱动态方案。 | 筛选、搜索、按钮只保留即时、轻量状态反馈；打开案例详情可有一次简短层级过渡。每个动效都写明它帮助识别的状态，并让“减少动态效果”用户获得同样信息。 | IBM 的 70/110/150/240ms tokens 是其系统参数，不能声称是 Apple 网页标准；不应给 14 张卡片加顺序入场或视差表演。 |
| [Ark UI](https://github.com/chakra-ui/ark/tree/8ba3f39d38cc5dfcd9b0b7c0f0135911d0e8e215) · `8ba3f39` · [MIT](https://github.com/chakra-ui/ark/blob/main/LICENSE) | [Dialog 键盘支持](https://ark-ui.com/docs/components/dialog)列出 Enter、Tab、Shift+Tab、Escape 与触发器焦点返回。 | 扩展现有自动检查：不仅测 Escape，还测 Tab 循环、触屏关闭按钮与关闭后焦点；分类按钮保留 `aria-pressed` 与文字状态。 | 把静态网站整体迁移到多框架组件状态机。 |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0) · `952435f` · [MIT](https://github.com/Leonxlnx/taste-skill/blob/main/LICENSE) | [作者 README](https://github.com/Leonxlnx/taste-skill#readme)强调真实图像、真实界面、朴素文案与浏览器检查；也给出“一屏一节”等固定构图规则。 | 将“真实素材、可追溯来源、渲染后检查”当成质量门；对每个抽象句子追问“对应哪张图、哪个物件、哪条作者原文”。 | 不把它的页面公式当作原创性来源；让所有页面统一套模板，仍会产生另一种 AI 式同质化。 |

### 官方规范与边界

- [Apple HIG · Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles)重视清楚、简洁、层级和访问自由；[Layout](https://developer.apple.com/design/human-interface-guidelines/layout)强调信息重要性与阅读顺序；[Motion](https://developer.apple.com/design/human-interface-guidelines/motion)强调目的性、可选、可取消且反馈简短。Apple 没有给此网页指定蓝色、圆角值或动效毫秒数，“苹果风格”应是这些原则的应用，不能用 Apple 标识或照抄页面。
- [W3C WCAG 2.2 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow)和[Resize Text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text)分别是窄屏与 200% 放大验证依据；[Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible)与[Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard)支撑键盘路径。满足这些单项检查不等于整站通过完整 WCAG 审计。

## 对现有图鉴的具体审读

实看 [桌面整页截图](../qa/desktop-1440.png)和 [390 宽手机截图](../qa/mobile-390.png)，并检查 `index.html`、`styles.css`、`app.js`。现有站点的来源边界与真实截图是优点；下一步应增加**每张图传递的信息量**。

| 优先级 | 现状与缺口 | 具体改法 | 可观察的验收 |
|---|---|---|---|
| P0 | 14 张案例基本使用同尺寸三列卡片，读者能看见作品，却难从图片直接读出“物件怎样成为内容”。 | 选 Nesterov、Li Lu、Sam 三站做一组截图注释：原图上用编号标出可见物件，旁边列“物件 → 触发 → 内容 → 快速入口 → 证据来源”；未实际操作的触发只标作者陈述。原图保持完整可查看。 | 不打开长文也能从图和注释复述三站的内容映射；每条交互推断可点回原作者资料。 |
| P0 | “好作品集，也可以是一座世界”“一站一世界”“值得带走的是设计判断”是通用概念句，未立刻说清此站的研究任务。 | 将副标题改成可验证动作，如“看 14 个真实首页，比较电视、房间、桌面怎样把项目变成可发现的内容”；章节名优先用用户要做的事，如“找相似网站”“看物件与内容的对应关系”。 | 首屏不滚动可说出本站收录什么、能如何比较、原站从哪里打开；两名新读者试读后仍需实测。 |
| P1 | 案例弹窗有核心想法、机制、借鉴、边界，但缺“从入口到项目详情、再回退”的逐步路径；四条方法卡仍偏抽象。 | 把最具代表性的 3–4 个案例补成步骤图或并排帧，分开“画面实见”“作者说明”“本站推断”；将方法卡链接回对应的图像标注，不再单列口号。 | 任一方法都能追到至少一张图、一段原作者说明和明确的未验证项。 |
| P1 | 多个颜色、间距、圆角数值分散在 CSS，今后新增组件易失去一致性。 | 建立“正文/次级文字/来源标签/危险或错误状态”等语义 tokens 和按钮、角标、链接状态规范；保持现有原生控件和静态架构。 | 5 类关键控件的默认、悬停、焦点、不可用状态一致；200% 放大后无文本裁切。 |
| P1 | 当前卡片悬停有上浮，筛选则直接重排；动效与任务状态尚未逐条建立关系。 | 仅为筛选/搜索结果数和弹窗层级加入短、可取消的状态过渡；减少动态效果时取消位移并保留文字反馈。不要引入自动滚动或循环装饰动画。 | `prefers-reduced-motion: reduce` 时路径与信息完整；键盘和触屏无需等待动画结束。 |

**候选动效规格（本站提案，不是 Apple 标准）**：按钮反馈约 100–150ms；弹窗淡入与背景压暗约 150–240ms；筛选卡片不做逐张延迟，结果数及时更新；所有过渡只使用 `opacity`/`transform`，遇到减少动态设置立即关闭位移。具体时长应在浏览器与用户试读中校准。

## 下一轮验证，不把主观判断写成完成事实

1. **任务测试**：给未参与制作的人一个具体目标“找出一个用电视预览项目且有快速阅读入口的案例，打开原站与作者说明”，记录成功、路径、耗时和卡点；与当前版同任务对照。未执行前不能声称“去 AI 味”或理解速度已改善。
2. **视觉评审**：在 1440、390、320 宽及浏览器 200% 放大下逐屏比较。检查 3 张注释图是否能同时看到原图、标签和来源；避免标签盖住原站重点物件。
3. **交互与无障碍**：键盘 Tab/Shift+Tab/Enter/Escape、触屏关闭、焦点返回、减少动态效果、图片请求失败和无脚本退路。现有 `qa/evidence.json` 仅记录当前版检查，不覆盖尚未制作的改进。
4. **来源核账**：每条新标注记录“图片实见／作者明说／本站推断”及截图日期；不得把第 2、3 类写成现场实测。

**采用判断**：本轮最值得借用的是 Primer 的设计约束、Base/Ark 的组件行为验收和 Carbon 的动效决策框架。现有静态站无需额外安装上述 UI 库。前 50 榜单中排名靠前的框架和 Agent 技能可用于发现，但高 Star 不足以证明它们能改善此图鉴的辨识度或阅读效率。

## 本轮落地与仍待验证

网站新增 Nesterov、Li Lu、Sam Bloch 三组原站截图标注，把可见物件、内容作用、访问路径和作者来源并排呈现；将章节标题改为具体浏览任务；筛选加入约 140ms 的统一入场反馈，弹窗加入简短层级过渡；减少动态效果时反馈时长趋近于零。保留静态 HTML 和原生 `<dialog>`。Playwright 本地脚本检查了键盘焦点进入、Tab 留在弹窗内、Escape 关闭和焦点返回，并在五种宽度验证图片解码、横向溢出和错误态，详见 [验收记录](../qa/evidence.json)。

以上只证明页面状态和代码行为；尚未让独立读者完成“找出一个可迁移案例”的任务对照，所以不能声称新增标注已提高理解速度或消除了全部模板感。
