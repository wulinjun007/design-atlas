# 中文交互作品集图鉴｜视觉方向与跨设备验收

核对日期：2026-12-13（Asia/Shanghai）  
用途：指导本地图鉴网页的版式、内容和动效，并作为桌面／手机验收依据。本文是**设计提案与检查表**，不是对已实现网页的测试结论。Apple Human Interface Guidelines（HIG）主要面向 Apple 平台的应用和游戏；这里借鉴其可迁移的原则。网页的具体可访问性门槛以 W3C WCAG 2.2 为依据。

## 1. 已核对的官方依据

| 主题 | Apple 官方原文可支持的原则 | 转为本图鉴的设计判断 |
| --- | --- | --- |
| 清晰与自主 | [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles/)要求界面清楚直接、建立可辨认的层级、让人自由探索并能快速跳过引导或返回。 | 首页先回答“这是什么、有哪些站、如何打开原站”；沉浸展示作为探索入口，始终保留可见的图鉴目录。 |
| 内容与布局 | [Layout](https://developer.apple.com/design/human-interface-guidelines/layout)建议按重要程度与阅读顺序排列、对齐、分组，并逐步披露次要内容；布局要适应屏幕尺寸和文字放大。 | 先展示原站真实截图与一句设计概念，再展开“空间隐喻／内容映射／值得借鉴／限制”；筛选器不压过截图。 |
| 中文文案 | [Writing](https://developer.apple.com/design/human-interface-guidelines/writing)强调每屏有明确目的、重要信息在前、按钮用直接的动作词，避免过度俏皮的标签。 | 用“查看原站”“阅读设计思路”“切换下一站”，避免只写“进入”“发现更多”等无法预测结果的按钮。 |
| 字体与可读性 | [Typography](https://developer.apple.com/design/human-interface-guidelines/typography)建议限制字体种类，通过字号与字重建立层级，避免小字和过细字重；放大文字时仍保留层级。 | 中文正文优先系统无衬线字体，标题、导语、正文、注释四层足够；事实说明不放进图片或 WebGL 画布。 |
| 动效 | [Motion](https://developer.apple.com/design/human-interface-guidelines/motion)要求动效服务于反馈和理解、不喧宾夺主、可以关闭或跳过，不让人反复等待动画。 | 只在入场、切换案例与焦点反馈使用短动效；缩略图和原站链接随时可操作；尊重 `prefers-reduced-motion`。 |
| 无障碍 | [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)要求信息不只依赖颜色或声音、文字可放大、控制有足够尺寸与间距、手势有替代操作，并留意自动播放及快速闪动。 | 状态同时用文字和形状表达；截图配说明和替代文字；静音为默认；悬停效果不是唯一入口。 |

### Apple 自有网页的可观察做法

2026-12-13 使用 Chromium 1440×900 实看 [Apple iPhone 页面](https://www.apple.com/iphone/)与 [Apple MacBook Pro 页面](https://www.apple.com/macbook-pro/)的首页首屏：前者以大标题、留白、可扫读的产品导航、单一主视觉和明确操作组成浅色页面；后者在深色背景上集中展示产品图、短标题和明确按钮。由这两张当日页面**推断**出的可借鉴方法是“让主图支配首屏，用极少的文字解释它，再给一个清楚的下一步”；浅色与深色都可行，关键是秩序和对比，而非照搬 Apple 的颜色、字体、图标或产品页面结构。页面内容会更新，此处只记录当日可见状态。

## 2. 本图鉴的建议视觉方向

**概念：安静的展厅，内容是可探索的世界。** 用中性底色和宽松留白承托各作者原始截图；复古房间、CRT、岛屿和桌面系统的差异由截图本身表达。图鉴的视觉语言负责导航、对照和理解，不抢走作品的角色。

| 部位 | 本项目建议（非 Apple 数值规范） | 可观察的完成条件 |
| --- | --- | --- |
| 首屏 | 一句中文主张＋原站 Nesterov 的真实大图＋图鉴数量／更新时间＋“浏览图鉴”行动。 | 访客在首屏知道这是交互作品集参考图鉴，并能直接进入案例列表。 |
| 内容节奏 | 深色沉浸开场，随后用明亮中性色承载研究卡片，重点案例可回到深色；不要连续复制同一页型。 | 主图、站点比较、设计方法、来源说明依次展开，邻近板块的重点明确。 |
| 案例卡 | 截图优先。标题下只放一行核心隐喻；再以“空间／媒介、可操作物件、内容映射、借鉴点、截图状态”五项说明。 | 不打开原站也能看懂“这个空间为什么是作品集”；点击原站可核对。 |
| 原站与证据 | 每卡同时给可点击原站 URL、截图状态（直接首页／点击入口后）、作者说明或项目源。 | 不把“点击后场景”误称为首次打开的首屏；没有证据的交互细节明确写“未验证”。 |
| 字体 | 系统中文无衬线栈；建议正文 16–18 CSS px、行高约 1.5–1.7，移动端不缩为细小注释。 | 标题、导语、正文、来源形成稳定层级；200% 文字缩放后仍可读。 |
| 色彩 | 石墨黑、暖白为骨架；只用一个低饱和强调色提示可操作项和分类。 | 正文在照片或视频上有稳定底板；颜色之外仍有文字状态。对比度实测通过后再定最终色值。 |
| 动效 | 案例入场、章节切换和按钮反馈可做轻微渐显；进度或可点状态用静态文本同步表示。 | 关动效后信息与导航完整，不能因等待动画阻止阅读。 |

**建议内容结构：** ① 原站与图鉴说明；② 已核对案例，按“房间物件／复古媒介／3D 岛屿／桌面系统与双入口”分组；③ 交互机制横向比较；④ 对游戏交互设计作品集可迁移的想法；⑤ 来源、截图时间及未验证边界。分组是方便读者比较的编辑判断，不表示作者原站自称属于某个流派。

已有原始站点研究与截图记录区分直接首页和点击入口后的场景；本仓库的 [全球补充案例](global-sources.md) 与 [GitHub 检索记录](github-benchmark.md) 保留新增来源。网页沿用这些事实边界，并在每张图旁标注截图状态、作者与原站入口。

## 3. 桌面验收检查项

建议至少检查 1440×900 与 1280×800（这是项目测试视口，不是 HIG 强制尺寸）。每项需用最终网页实测并记录“通过／失败／未测”。

| 检查项 | 操作与通过标准 | 依据 |
| --- | --- | --- |
| 首屏理解 | 不滚动即可读到中文图鉴标题、用途、进入列表的按钮及可辨认的原站主图；不靠视频加载才显现信息。 | Apple [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles/)；项目验收。 |
| 视觉层级 | 从标题到主图、短说明、行动按钮有清楚主次；每卡原站链接与图像状态可一眼找到；相邻区块不重复堆同尺寸卡片。 | Apple [Layout](https://developer.apple.com/design/human-interface-guidelines/layout)；项目验收。 |
| 真实图片 | 入选图逐张对应原 URL、正确作者、可辨认场景；加载页或启动门不得充当作品场景。图片裁剪不切断主要媒介。 | [全球补充案例](global-sources.md)与截图状态记录。 |
| 原站导航 | 每站“查看原站”实际打开正确域名；返回图鉴时筛选与阅读位置不意外丢失。 | Apple [Agency](https://developer.apple.com/design/human-interface-guidelines/design-principles/)；项目验收。 |
| 键盘与焦点 | 只用 Tab／Shift+Tab／Enter／Space 可到达并激活菜单、筛选、卡片、外链；焦点始终可见；展开面板可关闭。 | [WCAG 2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard)、[2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible)。 |
| 对比与放大 | 普通正文对背景 ≥4.5:1，大字 ≥3:1；浏览器文字放大至 200% 不裁切、不重叠、关键操作仍可用。 | [WCAG 1.4.3 Contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)、[1.4.4 Resize Text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text)。 |
| 动效和声音 | 模拟 `prefers-reduced-motion: reduce` 后，非必要位移／缩放被关掉或简化；文字与链接仍出现；声音不会未经操作自动播放。 | Apple [Motion](https://developer.apple.com/design/human-interface-guidelines/motion)、[Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)、[WCAG 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions)。 |

## 4. 手机验收检查项

建议实看 390×844、360×800 与 320×568，并在真实触屏或相应模拟环境中点按；这些是项目抽样视口。W3C 的 [1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow)明确以 320 CSS px 等效宽度检查常规纵向内容，图像等确需二维展示的局部可有例外。

| 检查项 | 操作与通过标准 | 依据 |
| --- | --- | --- |
| 阅读顺序 | 标题、说明、主图、案例、来源按自然纵向顺序出现；常规文本无横向滚动，截图可缩放或点开查看。 | Apple [Layout](https://developer.apple.com/design/human-interface-guidelines/layout)；[WCAG 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow)。 |
| 图像与信息 | 截图主体仍能辨认；若采用裁切缩略图，提供完整图查看入口。截图状态与原站链接不压在复杂图片的低对比区域。 | Apple [Typography](https://developer.apple.com/design/human-interface-guidelines/typography)、[Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)。 |
| 点击尺寸 | 主要按钮和卡片操作建议以约 44 CSS px 的可点区域作为本项目舒适目标；至少核对 WCAG AA 的 24×24 CSS px 或其间距／等效入口例外，避免相邻误触。 | [WCAG 2.5.8 Target Size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)；Apple HIG 的 44×44 **pt** 是 iOS 应用默认控制尺寸，不直接等于网页 CSS px。 |
| 手势替代 | 不要求拖拽、悬停或双击才能访问原站与设计分析；触摸和键盘都有清楚入口。 | Apple [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)；[WCAG Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard)。 |
| 安全区域 | 顶部菜单、底部按钮、图片查看关闭按钮不被系统栏或浏览器工具条遮挡；横竖屏切换后布局仍可用。 | Apple [Layout](https://developer.apple.com/design/human-interface-guidelines/layout) 的适配原则；项目验收。 |
| 性能与降级 | 弱网下先出现标题、文字和图像占位；单张图片加载失败时保留站名、说明与原站链接；关闭动效后可完整浏览。 | Apple [Purpose／Agency](https://developer.apple.com/design/human-interface-guidelines/design-principles/) 与 [Motion](https://developer.apple.com/design/human-interface-guidelines/motion)；项目验收。 |

## 5. 适用边界

- 以上 Apple 官方资料提供设计原则；**没有**给这本网页指定配色、字号、栅格或动画时长。表内项目尺寸和版式是本次提案，须在最终网页里验证。
- WCAG 页面为网页可访问性依据；表内单项达标不等于整站通过 WCAG 合规审计。
- Apple 自有网页的首屏观察只说明 2026-12-13 当日可见结构，不能证明其全部页面、动效、移动端或无障碍状态；图鉴成品的实测记录另见 `../qa/evidence.json`。
