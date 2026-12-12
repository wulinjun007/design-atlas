const categories = [
  {
    id: "all",
    name: "全部",
    intent: "跨领域快速扫库，先找方向再深入研究。",
  },
  {
    id: "portfolio",
    name: "综合作品集",
    intent: "看完整项目包装、视觉表达和设计师个人品牌。",
  },
  {
    id: "ux",
    name: "UI/UX",
    intent: "研究真实产品流程、界面模式和体验细节。",
  },
  {
    id: "game",
    name: "游戏UI/游戏交互",
    intent: "拆 HUD、背包、商城、活动、设置、战斗和无障碍。",
  },
  {
    id: "hmi",
    name: "HMI/汽车座舱",
    intent: "组合概念作品、车企资料和官方规范研究座舱体验。",
  },
  {
    id: "visual",
    name: "网页/视觉灵感",
    intent: "捕捉高级网站、Landing Page、品牌叙事和版式气质。",
  },
  {
    id: "system",
    name: "设计系统",
    intent: "学习组件、Token、状态、平台规范和企业产品体系。",
  },
  {
    id: "career",
    name: "Case Study/求职方法",
    intent: "学习如何把项目过程讲成有说服力的作品集故事。",
  },
  {
    id: "builder",
    name: "作品集搭建",
    intent: "选择适合自己的作品集网站搭建与托管方式。",
  },
  {
    id: "creative",
    name: "创意前端/个人站",
    intent: "研究真实创意开发者、工作室和互动作品集的表达。",
  },
];

const sites = [
  site("Behance", "portfolio", "https://www.behance.net/", "完整项目、视觉、UI、HMI、品牌与动效的综合作品集平台。", "看完整 Case Study 排版、项目包装和视觉呈现。", "产品/UI/视觉/HMI 设计师", "项目叙事与成果包装的高密度样本库", 3, ["case-study", "visual", "hmi"]),
  site("Dribbble", "portfolio", "https://dribbble.com/", "单屏 UI、动效、图标、视觉概念和设计风格的快速灵感池。", "找视觉风格、界面局部表现和氛围参考。", "需要快速找视觉方向的设计师", "高频视觉检索和风格捕捉", 2, ["ui", "motion", "shots"]),
  site("站酷 ZCOOL", "portfolio", "https://www.zcool.com.cn/", "国内 UI、视觉、游戏、品牌和商业项目展示平台。", "看国内招聘市场、作品包装和本土视觉趋势。", "面向国内求职或客户项目的设计师", "理解中文语境下的作品集呈现方式", 3, ["china", "portfolio", "visual"]),
  site("Bestfolios", "portfolio", "https://www.bestfolios.com/", "专门收录产品、UI、UX 设计师个人作品集。", "研究作品集首页结构、项目排列和个人品牌表达。", "准备求职作品集的产品设计师", "作品集结构研究的核心入口", 3, ["portfolio", "career", "structure"], true),
  site("Awwwards", "portfolio", "https://www.awwwards.com/", "高端网站、作品集、创意交互和获奖网页案例。", "研究首页、动效、品牌感、网页叙事和实验交互。", "想提升网页气质与互动记忆点的人", "高级网站体验的标杆样本", 3, ["web", "motion", "award"], true),
  site("Figma Community", "portfolio", "https://www.figma.com/community", "UI Kit、设计系统、原型文件和案例文件社区。", "看别人如何组织真实设计文件、组件和页面结构。", "需要拆文件结构和组件组织的设计师", "从最终视觉深入到文件组织方式", 3, ["figma", "ui-kit", "system"]),
  site("UI8", "portfolio", "https://ui8.net/", "高完成度 UI Kit、界面、3D 和设计素材市场。", "找商业级视觉完成度、组件风格和素材参考。", "需要提升视觉精度的 UI 设计师", "成熟视觉风格与资产质量参考", 2, ["ui-kit", "visual", "assets"]),

  site("Mobbin", "ux", "https://mobbin.com/", "真实 App 和 Web 产品界面截图与流程参考。", "拆成熟产品页面、流程、Pattern 和细节。", "产品设计师、交互设计师", "真实产品模式库，长期必看", 3, ["flow", "pattern", "product"], true),
  site("Page Flows", "ux", "https://pageflows.com/", "收录产品用户流程，覆盖注册、购买、搜索、设置等路径。", "研究完整用户路径和关键节点设计。", "做流程、转化和体验优化的人", "把单页界面放回完整体验链路", 3, ["flow", "ux", "conversion"], true),
  site("Refero", "ux", "https://refero.design/", "按页面、流程、UX Pattern、UI Element 组织真实产品参考。", "从页面类型和产品场景检索参考。", "需要按任务快速找参考的产品设计师", "检索效率高，适合日常工作台", 3, ["web", "ios", "patterns"]),
  site("SaaSFrame", "ux", "https://www.saasframe.io/", "真实 SaaS 页面、注册、付费、设置和营销页案例。", "研究 Dashboard、Pricing、Onboarding 和 B 端产品结构。", "SaaS / B 端产品设计师", "SaaS 流程和商业页面参考", 2, ["saas", "dashboard", "growth"]),
  site("UX Archive", "ux", "https://uxarchive.com/", "成熟 App 的完整用户流程归档。", "研究移动端用户路径、步骤拆分和界面节奏。", "移动产品设计师", "经典流程研究入口", 2, ["mobile", "flow", "archive"]),
  site("Growth.Design", "ux", "https://growth.design/", "用故事形式拆解 UX 与增长问题的案例库。", "学习如何讲清体验问题、行为心理和增长策略。", "产品设计师、增长设计师", "把 UX 分析讲得清楚、有故事感", 3, ["growth", "case-study", "psychology"]),
  site("Collect UI", "ux", "https://collectui.com/", "按页面类型聚合 UI 设计灵感。", "快速搜登录、设置、空状态等具体页面类型。", "需要快速找 UI 局部参考的人", "轻量页面灵感检索", 1, ["ui", "pattern", "screens"]),
  site("UI Jar", "ux", "https://uijar.com/", "真实项目界面和产品 UI 灵感集合。", "补充不同产品类型的界面参考。", "UI 设计师、产品设计师", "跨产品的界面审美样本", 1, ["ui", "web", "inspiration"]),
  site("UI Garage", "ux", "https://www.uigarage.net/", "历史 UI Pattern 收藏站，旧记录显示站点已进入关闭状态。", "作为历史收藏保留，不建议作为主力资料库。", "整理旧收藏时用于归档", "标记历史状态，避免继续依赖", 1, ["historic", "ui"], false, "historic"),
  site("Designvault", "ux", null, "旧收藏名，当前同名项目较多，具体链接需要重新确认。", "保留为待核验线索，后续再查证。", "整理历史收藏的人", "避免把不确定网站误放进正式库", 1, ["pending", "archive"], false, "pending"),

  site("Game UI Database", "game", "https://www.gameuidatabase.com/", "大量游戏 UI 截图资料库。", "拆 HUD、背包、商城、活动、设置、战斗等界面。", "游戏 UI / UX 设计师", "游戏界面研究的核心数据库", 3, ["game-ui", "hud", "screens"], true),
  site("Interface In Game", "game", "https://interfaceingame.com/", "游戏 UI 截图与视频参考，可按类型研究。", "按游戏类型和界面类型拆案例。", "游戏交互、系统设计、UI 设计师", "把游戏界面放入玩法和情境中观察", 3, ["game-ui", "video", "interaction"], true),
  site("Game UI Face", "game", null, "旧收藏名称，当时没有成功确认网址。", "作为待核验收藏保留，不伪造访问链接。", "维护历史收藏的人", "保留线索，等待下一次证据确认", 1, ["pending", "game-ui"], false, "pending"),
  site("The Interface Archive", "game", null, "旧收藏名称，当时没有找到足够证据确认具体网站。", "作为待核验收藏保留，不补假链接。", "维护历史收藏的人", "保留名称而不制造错误来源", 1, ["pending", "archive"], false, "pending"),
  site("Game Accessibility Guidelines", "game", "https://gameaccessibilityguidelines.com/", "游戏无障碍设计指南，覆盖视觉、听觉、认知和输入。", "设计色盲、字号、认知负担和输入辅助方案。", "游戏 UX、系统设计、可访问性研究者", "让游戏 UI 方案更专业、更可论证", 3, ["accessibility", "game", "guideline"]),
  site("Xbox Accessibility Guidelines", "game", "https://learn.microsoft.com/en-us/gaming/accessibility/guidelines", "Xbox 官方游戏无障碍规范。", "为游戏体验设计提供平台级依据。", "游戏产品与体验设计师", "官方规范，可支撑作品集决策说明", 3, ["xbox", "accessibility", "official"]),
  site("awesome-game-design", "game", "https://github.com/Roobyx/awesome-game-design", "游戏设计知识库与资源集合。", "补充玩法系统、GDD、设计方法和案例。", "游戏设计、游戏 UX 入门到进阶", "从 UI 扩展到完整游戏设计语言", 2, ["github", "game-design", "resources"]),
  site("awesome-gamedev", "game", "https://github.com/calinou/awesome-gamedev", "游戏开发资源集合。", "理解设计到研发落地所需的技术和工具。", "需要跨设计与研发沟通的人", "补齐游戏生产链条视角", 1, ["github", "gamedev", "tools"]),

  site("Behance HMI", "hmi", "https://www.behance.net/search/projects/hmi", "Behance 中的 HMI 概念项目和座舱作品集。", "找车机、中控、仪表和概念座舱项目包装。", "HMI 设计师、车机 UI 研究者", "HMI 概念作品集的密集入口", 3, ["hmi", "portfolio", "concept"]),
  site("Dribbble Automotive UI", "hmi", "https://dribbble.com/search/automotive-ui", "Dribbble 上的汽车 UI、仪表和中控视觉概念。", "找座舱视觉氛围、仪表盘和卡片布局灵感。", "HMI 视觉/UI 设计师", "快速捕捉汽车 UI 风格趋势", 2, ["automotive", "ui", "visual"]),
  site("Car Design News", "hmi", "https://www.cardesignnews.com/", "汽车设计趋势、品牌设计和座舱相关报道。", "理解汽车行业设计语境与趋势。", "HMI、工业设计、汽车产品研究者", "让车机设计不只停在界面层", 2, ["automotive", "news", "trend"]),
  site("Android for Cars", "hmi", "https://developers.google.com/cars/design", "Android Automotive / Android Auto 官方设计规范。", "研究车机信息架构、交互限制和平台规范。", "车机/HMI 设计师", "官方车载系统设计依据", 3, ["official", "android", "cars"]),
  site("Apple Human Interface Guidelines", "hmi", "https://developer.apple.com/design/human-interface-guidelines/", "Apple 平台体验原则与 CarPlay 相关设计资源入口。", "学习平台级交互原则、系统一致性和 CarPlay 迁移思路。", "产品、HMI、系统设计师", "系统级体验判断基准", 3, ["apple", "hig", "official"], true),
  site("Google Design", "hmi", "https://design.google/", "Google 产品设计、系统方法和设计文化内容。", "学习成熟产品团队的设计方法和系统思维。", "产品设计师、设计系统研究者", "补足设计方法论和平台视角", 2, ["google", "method", "system"]),
  site("Pinterest HMI Moodboard", "hmi", "https://www.pinterest.com/search/pins/?q=hmi%20dashboard%20ui", "HMI、仪表、中控视觉情绪板搜索入口。", "快速收集座舱 UI 氛围、材质和概念拼图。", "前期探索和 Moodboard 阶段", "低成本发散视觉方向", 1, ["moodboard", "hmi", "visual"]),
  site("Mercedes-Benz 官方资料", "hmi", "https://www.mercedes-benz.com/", "车企官方数字座舱、品牌体验和量产功能资料。", "研究真实量产车 UI、功能和品牌体验语言。", "HMI 设计师、汽车体验研究者", "用真实产品校准概念设计", 2, ["oem", "hmi", "brand"]),
  site("Tesla 官方资料", "hmi", "https://www.tesla.com/", "Tesla 车辆、中控体验和产品功能资料。", "研究极简车机信息架构与真实功能表达。", "HMI、产品体验研究者", "量产车交互与功能优先级参考", 2, ["oem", "hmi", "product"]),
  site("NIO 官方资料", "hmi", "https://www.nio.com/", "蔚来产品、数字座舱、服务和品牌体验资料。", "研究中国新能源车座舱与服务体验。", "HMI、服务设计、产品设计师", "本土车企体验样本", 2, ["oem", "china", "hmi"]),

  site("Land-book", "visual", "https://land-book.com/", "商业网站与 Landing Page 灵感库。", "研究首页结构、商业页面版式和视觉节奏。", "网页设计师、作品集搭建者", "高质量网页结构参考", 2, ["landing", "web", "layout"]),
  site("One Page Love", "visual", "https://onepagelove.com/", "单页网站与一页式作品集案例。", "研究个人站首页、长滚动叙事和单页信息组织。", "做个人作品集网站的人", "单页叙事结构参考", 2, ["one-page", "portfolio", "web"]),
  site("Httpster", "visual", "https://httpster.net/", "偏极简、实验、字体和网格气质的网站画廊。", "看字体、留白、网格和克制视觉气质。", "追求高级网页气质的设计师", "风格敏感度训练", 2, ["typography", "minimal", "web"]),
  site("Lapa Ninja", "visual", "https://www.lapa.ninja/", "Landing Page 与长页面结构案例集合。", "拆完整商业页面的信息层级和模块顺序。", "产品、市场页、作品集设计师", "长页面结构样本", 2, ["landing", "structure", "web"]),
  site("Godly", "visual", "https://godly.design/", "高质量创意 Web、动效和视觉体验案例。", "研究高级动效、创意前端和网页视觉表达。", "想提升高级感和互动表达的人", "当代创意网站精选", 3, ["web", "motion", "creative"], true),
  site("SiteInspire", "visual", "https://www.siteinspire.com/", "高端 Web、Portfolio、极简和品牌网站画廊。", "研究作品集、品牌网站和极简网页系统。", "作品集/品牌网站设计师", "成熟审美与网页分类检索", 3, ["portfolio", "brand", "web"]),
  site("Muzli", "visual", "https://muz.li/", "综合设计灵感入口和设计内容聚合。", "作为日常灵感流与设计资讯入口。", "需要保持设计敏感度的人", "低门槛日常输入", 1, ["inspiration", "daily", "design"]),
  site("Best Website Gallery", "visual", "https://bestwebsite.gallery/", "网站版式、案例和作品集参考画廊。", "研究网页构图、视觉方向和项目展示方式。", "网页设计师、创意开发者", "网页视觉样本补充库", 2, ["web", "gallery", "portfolio"]),

  site("Material Design 3", "system", "https://m3.material.io/", "Google Material 3 组件、Token、状态和 Motion 系统。", "学习现代组件系统、设计 Token 和交互动效规范。", "产品设计师、设计系统设计师", "跨平台产品系统基础", 3, ["material", "system", "tokens"], true),
  site("Fluent 2", "system", "https://fluent2.microsoft.design/", "微软跨端设计系统。", "学习复杂企业产品、跨端组件和可访问性。", "B 端、企业产品和系统设计师", "企业级产品系统参考", 3, ["microsoft", "enterprise", "system"]),
  site("Carbon Design System", "system", "https://carbondesignsystem.com/", "IBM 企业产品设计系统。", "研究复杂数据产品、表单、状态和企业级组件。", "B 端产品设计师", "复杂业务界面的系统样本", 3, ["ibm", "enterprise", "components"]),
  site("Atlassian Design System", "system", "https://atlassian.design/", "Atlassian 面向复杂协作产品的设计系统。", "学习 B 端协作产品、工作流和信息密度处理。", "SaaS / 协作产品设计师", "复杂产品体验语言参考", 3, ["saas", "system", "collaboration"]),
  site("Primer", "system", "https://primer.style/", "GitHub 产品设计系统。", "研究开发者产品、代码平台和清晰组件体系。", "开发者工具、B 端产品设计师", "开发者产品的系统语言", 2, ["github", "developer", "system"]),
  site("Spectrum", "system", "https://spectrum.adobe.com/", "Adobe 设计系统。", "学习创作工具、复杂控件和专业软件体验。", "工具类产品、创作软件设计师", "专业工具界面参考", 2, ["adobe", "tool", "system"]),
  site("Ant Design", "system", "https://ant.design/", "国内成熟 B 端组件与设计体系。", "研究企业后台、表格、表单和工作台结构。", "B 端产品设计师", "中文语境 B 端系统高频参考", 3, ["china", "b2b", "system"]),
  site("TDesign", "system", "https://tdesign.tencent.com/", "腾讯企业级设计系统。", "研究多端组件、企业产品和国内系统实践。", "B 端、多端产品设计师", "本土企业系统参考", 2, ["tencent", "china", "system"]),
  site("HarmonyOS Design", "system", "https://developer.huawei.com/consumer/cn/design/", "华为 HarmonyOS 设计规范。", "学习多设备、多屏协同和车机迁移价值。", "移动端、IoT、HMI 设计师", "多设备体验迁移参考", 3, ["harmonyos", "multi-device", "hmi"]),
  site("Design Systems Directory", "system", "https://designsystems.directory/sites/", "全球设计系统索引。", "按行业和品牌扩展设计系统学习库。", "设计系统研究者", "从单个规范扩展到全球样本", 2, ["directory", "system", "index"]),

  site("Case Study Club", "career", "https://www.casestudy.club/", "优秀 Case Study 和作品集案例集合。", "学习项目标题、背景、过程、结果和视觉讲述方式。", "准备求职作品集的设计师", "Case Study 写作与结构核心参考", 3, ["case-study", "career", "portfolio"]),
  site("UX Design Awards", "career", "https://ux-design-awards.com/", "成熟产品与 UX 项目案例。", "研究优秀 UX 项目的问题定义、创新点和成果描述。", "UX 设计师、作品集优化者", "获奖级项目表达参考", 2, ["award", "ux", "case-study"]),
  site("NN/g", "career", "https://www.nngroup.com/", "UX 方法、研究、作品集建议和可用性知识。", "给作品集的设计决策和方法论补依据。", "需要增强论证力的产品设计师", "权威 UX 方法论来源", 3, ["ux", "method", "career"]),
  site("Interaction Design Foundation", "career", "https://www.interaction-design.org/", "UX、交互、游戏 UX 与作品集指导内容。", "学习 UX 概念、作品集建议和设计方法。", "转岗、补理论、做作品集的人", "系统补课和方法论入口", 2, ["learning", "ux", "portfolio"]),
  site("Laws of UX", "career", "https://lawsofux.com/", "UX 心理学原则集合。", "增强设计决策论证，把选择讲得更有依据。", "产品设计师、交互设计师", "简洁易用的行为心理依据库", 2, ["psychology", "ux", "principles"]),
  site("Creative Bloq", "career", "https://www.creativebloq.com/", "创意行业作品集、设计案例和工具内容。", "补充作品集案例合集与创意行业趋势。", "视觉、品牌、网页设计师", "泛创意领域参考", 1, ["creative", "career", "portfolio"]),
  site("Creative Dev Jobs", "career", "https://www.creativedevjobs.com/", "创意开发者职位与 Three.js / WebGL 相关作品集生态。", "观察创意开发岗位要求与个人站表达。", "创意前端、互动设计求职者", "把作品集和岗位市场连接起来", 2, ["creative-dev", "jobs", "webgl"]),
  site("portfolio-case-study-generator", "career", "https://github.com/topics/portfolio-case-study", "项目笔记到作品集故事的自动化/模板线索。", "研究如何把原始项目资料转成 Case Study。", "想标准化作品集写作流程的人", "从素材整理到叙事输出的流程参考", 1, ["github", "case-study", "workflow"]),

  site("Readymag", "builder", "https://readymag.com/", "杂志感、艺术化、强视觉叙事的网站搭建工具。", "做更有编辑感和视觉实验性的作品集。", "视觉表达强、想做非模板站的人", "适合做高风格化作品集", 2, ["builder", "editorial", "portfolio"]),
  site("Semplice", "builder", "https://www.semplice.com/", "面向专业设计师作品集的网站系统。", "搭建设计师个人作品集和项目展示。", "专业设计师、工作室", "作品集建站专门工具", 2, ["builder", "portfolio", "designer"]),
  site("Webflow", "builder", "https://webflow.com/", "高自由度响应式网站搭建平台。", "做复杂响应式、动效和可运营作品集网站。", "希望拥有较强控制力的设计师", "自由度和发布能力均衡", 3, ["builder", "responsive", "cms"]),
  site("Framer", "builder", "https://www.framer.com/", "适合快速做高级设计师作品集的网站工具。", "快速实现高质感个人站、动效和响应式。", "产品设计师、独立设计师", "速度与高级感兼具", 3, ["builder", "portfolio", "motion"]),
  site("Figma Prototype", "builder", "https://www.figma.com/prototyping/", "用 Figma 原型临时在线展示作品。", "快速做可分享的作品集原型或项目演示。", "时间紧、需要快速展示的人", "低成本临时展示方案", 1, ["figma", "prototype", "showcase"]),
  site("个人独立网站", "builder", null, "最终职业品牌阵地，通常由自定义域名和个人内容系统组成。", "长期沉淀个人品牌、项目、文章和联系入口。", "想建立长期职业资产的设计师", "比平台作品集更可控、更有品牌感", 3, ["brand", "portfolio", "owned"], false, "pending"),

  site("Bruno Simon", "creative", "https://bruno-simon.com/", "3D 世界化作品集，具有强互动记忆点。", "研究如何用交互本身成为个人品牌。", "创意前端、互动设计师", "个人站记忆点的经典案例", 3, ["3d", "portfolio", "webgl"], true),
  site("Justine Soulié", "creative", "https://justinesoulie.fr/", "Creative Developer 作品展示。", "研究创意开发者如何呈现项目与技能。", "创意前端、互动设计求职者", "个人作品表达参考", 2, ["creative-dev", "portfolio", "motion"]),
  site("Bilal El Moussaoui", "creative", "https://bilal.show/", "实验型 Web / Portfolio。", "看更自由的作品展示、动效和页面转场。", "创意前端、网页设计师", "实验网页表达样本", 2, ["experimental", "portfolio", "web"]),
  site("Sébastien Lempens", "creative", "https://www.sebastien-lempens.com/", "视觉与交互叙事型作品集。", "研究项目进入方式、页面节奏和互动细节。", "创意开发者、作品集设计师", "叙事型个人站参考", 2, ["portfolio", "story", "interaction"]),
  site("Sector 32", "creative", "https://www.sector32.net/", "创意前端和数字体验网站。", "研究工作室/个人站的空间感和动效。", "创意前端、数字体验设计师", "创意前端气质参考", 2, ["creative", "web", "motion"]),
  site("Arkon Digital", "creative", "https://arkon.digital/", "数字体验、动效和创意前端工作室。", "研究工作室项目展示、动效和品牌语气。", "数字体验设计师、工作室", "商业化创意前端参考", 2, ["studio", "motion", "web"]),
  site("Max Yinger", "creative", "https://yinger.dev/", "Creative Developer Portfolio。", "看开发者个人站如何展示项目与技术能力。", "创意开发求职者", "技术与视觉结合的个人表达", 2, ["developer", "portfolio", "web"]),
  site("Romain Granai", "creative", "https://romaingranai.xyz/", "创意交互个人站。", "研究网页互动、视觉实验和个人识别度。", "创意前端、互动设计师", "小体量个人站的实验表达", 2, ["creative", "portfolio", "interaction"]),
  site("Lusion", "creative", "https://lusion.co/", "3D / WebGL / 数字体验工作室。", "研究高端 3D 网页、品牌项目和数字体验。", "创意前端、互动团队", "WebGL 商业项目标杆", 3, ["3d", "webgl", "studio"]),
  site("Active Theory", "creative", "https://activetheory.net/", "高端 WebGL 互动体验工作室。", "研究大型互动项目、技术视觉和品牌体验。", "创意前端、体验设计团队", "顶级互动体验参考", 3, ["webgl", "studio", "interaction"]),
  site("Soulwire", "creative", "https://soulwire.co.uk/", "创意技术与互动实验作品。", "研究生成艺术、互动实验和技术审美。", "创意技术、互动设计师", "技术驱动视觉表达参考", 2, ["creative-tech", "experiment", "code"]),
  site("Yambo Studio", "creative", "https://www.yambo-studio.com/", "3D、视觉和数字艺术工作室。", "研究 3D 视觉、动态叙事和创意展示。", "3D / Motion / Web 设计师", "3D 视觉风格参考", 3, ["3d", "studio", "visual"]),
  site("Niccolò Miranda", "creative", "https://www.niccolomiranda.com/", "Editorial 风格和创意网页排版个人站。", "研究文字、网格、动效和编辑感作品集。", "作品集、网页、视觉设计师", "编辑感个人站经典案例", 3, ["editorial", "portfolio", "typography"]),
  site("Gloria Lo", "career", "https://www.glorialo.design/", "以清楚的项目入口和长案例呈现问题、本人角色、设计过程与验证。", "研究 UX Case Study 的阅读骨架和证据顺序。", "准备长案例与求职作品集的设计师", "让内容与个人贡献先被看懂", 3, ["global", "case-study", "content-first"]),
  site("Rauno Freiberg", "creative", "https://rauno.me/craft", "将交互片段、独立原型和文章分层组织的交互设计与工程个人站。", "研究微交互、状态、触感和可操作原型的分层展示。", "交互设计师、创意开发者", "把看效果、操作原型和读判断分开", 3, ["global", "micro-interaction", "prototype"]),
  site("Dennis Snellenberg", "creative", "https://dennissnellenberg.com/", "用项目列表、磁吸按钮、连续滚字和页面过渡建立浏览节奏。", "研究动作如何帮助选择、切换和角色说明。", "网页设计师、创意开发者", "鲜明动效与清晰项目信息并存", 3, ["global", "motion", "portfolio"]),
  site("Yuta Abe", "creative", "https://yutaabe.com/", "以个人图形、循环项目列表与详情过渡形成独特表达。", "研究品牌图形和项目内容如何分层。", "创意前端、个人站设计师", "视觉记忆点不阻挡角色与项目阅读", 2, ["global", "graphic", "frontend"]),
];

const globalSpotlights = [
  { id: "gloria-lo", name: "Gloria Lo", mode: "2d", label: "内容优先", role: "UX 作品集", url: "https://www.glorialo.design/", title: "让案例内容先被看懂", takeaway: "先呈现问题、角色与关键取舍，再添加局部反馈。", cost: "中文长文、窄屏单栏和图文层级仍要独立设计。", tags: ["案例叙事", "阅读结构", "Webflow"] },
  { id: "rauno", name: "Rauno Freiberg", mode: "2d", label: "微交互", role: "交互设计与工程", url: "https://rauno.me/craft", title: "先看细节，再进入原型", takeaway: "把预览、可操作原型和设计判断分成不同深度。", cost: "视频体积、暂停策略和独立原型都需要维护。", tags: ["微交互", "原型", "状态反馈"] },
  { id: "dennis", name: "Dennis Snellenberg", mode: "2d", label: "滚动与过渡", role: "创意设计与开发", url: "https://dennissnellenberg.com/", title: "用动作建立浏览节奏", takeaway: "动效服务选择与切换，同时清楚交代角色和署名。", cost: "滚动引擎、路由和断点生命周期会增加维护。", tags: ["磁吸反馈", "页面过渡", "GSAP"] },
  { id: "lusion", name: "Lusion", mode: "hybrid", label: "局部 3D", role: "创意工作室", url: "https://lusion.co/", title: "让 3D 成为局部舞台", takeaway: "视觉记忆点与可直接阅读的项目内容分层。", cost: "模型、纹理、GPU、加载和失败退路都要维护。", tags: ["WebGL", "局部3D", "视觉叙事"] },
  { id: "yuta", name: "Yuta Abe", mode: "hybrid", label: "局部图形", role: "创意前端", url: "https://yutaabe.com/", title: "品牌图形与项目内容分层", takeaway: "用图形强化识别度，详情仍要交代角色、背景与判断。", cost: "图形、输入、主题和路由变化需要分别维护。", tags: ["品牌图形", "项目过渡", "亚洲语境"] },
  { id: "bruno", name: "Bruno Simon", mode: "3d", label: "沉浸式 3D", role: "创意开发者", url: "https://bruno-simon.com/", title: "把作品集变成可玩的世界", takeaway: "借鉴输入、状态和可玩机制，但保留直接项目入口。", cost: "资产、渲染、物理、输入教学和跨端成本最高。", tags: ["Three.js", "物理交互", "多输入"] },
];

const githubRepositories = [
  repo(1, "academicpages/academicpages.github.io", 17877, "SCSS", "MIT", "https://github.com/academicpages/academicpages.github.io", "内容组织成熟；学术语境不等于设计案例。"),
  repo(2, "alshedivat/al-folio", 16426, "HTML", "MIT", "https://github.com/alshedivat/al-folio", "适合长文与项目结构；重点面向学术主页。"),
  repo(3, "codewithsadee/vcard-personal-portfolio", 8189, "HTML", "MIT", "https://github.com/codewithsadee/vcard-personal-portfolio", "原生 HTML/CSS/JS；长案例与减少动态需另设计。"),
  repo(4, "saadpasta/developerFolio", 6676, "JavaScript", "GPL-3.0", "https://github.com/saadpasta/developerFolio", "开发者模板；项目明确提示当前非活跃维护。"),
  repo(5, "Evavic44/portfolio-ideas", 6452, "Markdown", "MIT", "https://github.com/Evavic44/portfolio-ideas", "用于发现作者原站；它是链接库，不是整站底座。"),
  repo(6, "HugoBlox/hugo-theme-academic-cv", 5106, "Jupyter", "MIT", "https://github.com/HugoBlox/hugo-theme-academic-cv", "内容与 CV 工程完整，领域仍偏学术。"),
  repo(7, "RyanFitzgerald/devportfolio", 5007, "Astro", "MIT", "https://github.com/RyanFitzgerald/devportfolio", "轻量 Astro 底座；长案例、移动导航与减少动态需改造。"),
  repo(8, "vivek9patel/vivek9patel.github.io", 4333, "JavaScript", "MIT", "https://github.com/vivek9patel/vivek9patel.github.io", "桌面模拟入口鲜明；招聘阅读效率要单独验证。"),
  repo(9, "ashutosh1919/masterPortfolio", 4226, "JavaScript", "MIT", "https://github.com/ashutosh1919/masterPortfolio", "开发者技能结构需改写为 UX 判断、责任和证据。"),
  repo(10, "rammcodes/Dopefolio", 3763, "HTML", "GPL-3.0", "https://github.com/rammcodes/Dopefolio", "常规项目索引清楚，但不是游戏 UX 长案例成品。"),
  repo(11, "adrianhajdin/portfolio_website", 3489, "JavaScript", "未识别", "https://github.com/adrianhajdin/portfolio_website", "教程型模板；采用前先核许可和当前依赖。"),
  repo(12, "albinotonnina/albinotonnina.com", 2825, "JavaScript", "NOASSERTION", "https://github.com/albinotonnina/albinotonnina.com", "滚动叙事原理有参考价值；作者限制改名换内容后分发。"),
  repo(13, "bedimcode/responsive-portfolio-website-Alexa", 2676, "CSS", "未识别", "https://github.com/bedimcode/responsive-portfolio-website-Alexa", "有响应式规则；名称不能代替触摸与长中文实测。"),
  repo(14, "said7388/developer-portfolio", 2415, "JavaScript", "未识别", "https://github.com/said7388/developer-portfolio", "Next.js 开发者模板；先核许可与维护成本。"),
  repo(15, "arifszn/gitprofile", 2332, "TypeScript", "MIT", "https://github.com/arifszn/gitprofile", "快速生成 GitHub 档案；不能代替 UX 取舍和贡献证据。"),
  repo(16, "tbakerx/react-resume-template", 2150, "TypeScript", "MIT", "https://github.com/tbakerx/react-resume-template", "履历结构清楚，但不是完整案例阅读层。"),
  repo(17, "chrismwilliams/astro-theme-cactus", 1757, "Astro", "MIT", "https://github.com/chrismwilliams/astro-theme-cactus", "适合内容与长文；作品集叙事和动效需另补。"),
  repo(18, "chetanverma16/react-portfolio-template", 1710, "JavaScript", "未识别", "https://github.com/chetanverma16/react-portfolio-template", "可研究组件组织；许可和真实运行需先复核。"),
  repo(19, "mldangelo/personal-site", 1702, "TypeScript", "MIT", "https://github.com/mldangelo/personal-site", "内容工程与静态发布可参考，非 3D 方案。"),
  repo(20, "varadbhogayata/varadbhogayata.github.io", 1544, "HTML", "MIT", "https://github.com/varadbhogayata/varadbhogayata.github.io", "基础导航和项目结构候选，本轮未构建运行。"),
];

const state = {
  query: "",
  category: "all",
  priority: "all",
  status: "all",
  saved: new Set(),
  recent: [],
  globalFilter: "all",
  repoQuery: "",
  reduced: false,
};

const categoryRail = document.querySelector("#categoryRail");
const collectionGrid = document.querySelector("#collectionGrid");
const siteGrid = document.querySelector("#siteGrid");
const template = document.querySelector("#cardTemplate");
const searchInput = document.querySelector("#searchInput");
const heroSearch = document.querySelector("#heroSearch");
const priorityFilter = document.querySelector("#priorityFilter");
const resultCount = document.querySelector("#resultCount");
const totalCount = document.querySelector("#totalCount");
const verifiedCount = document.querySelector("#verifiedCount");
const savedList = document.querySelector("#savedList");
const recentList = document.querySelector("#recentList");
const globalGrid = document.querySelector("#globalGrid");
const repoGrid = document.querySelector("#repoGrid");
const repoSearch = document.querySelector("#repoSearch");
const repoCount = document.querySelector("#repoCount");
const motionControl = document.querySelector("#motionControl");

function repo(rank, name, stars, language, license, url, fit) {
  return { rank, name, stars, language, license, url, fit };
}

function site(name, category, url, summary, use, audience, value, priority, tags = [], focus = false, status = "verified") {
  return { id: slugify(name), name, category, url, summary, use, audience, value, priority, tags, focus, status };
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-").replace(/^-|-$/g, "");
}

function init() {
  loadMemory();
  totalCount.textContent = sites.length;
  verifiedCount.textContent = sites.filter((item) => item.status === "verified").length;
  renderFocus();
  renderCategoryRail();
  renderCollections();
  renderGlobal();
  renderRepositories();
  applyMotionPreference();
  render();
  bindEvents();
}

function bindEvents() {
  searchInput.addEventListener("input", (event) => {
    state.query = event.target.value.trim().toLowerCase();
    heroSearch.value = event.target.value;
    render();
  });

  heroSearch.addEventListener("input", (event) => {
    state.query = event.target.value.trim().toLowerCase();
    searchInput.value = event.target.value;
    render();
  });

  priorityFilter.addEventListener("change", (event) => {
    state.priority = event.target.value;
    render();
  });

  document.querySelectorAll("[data-status]").forEach((button) => {
    button.addEventListener("click", () => {
      state.status = button.dataset.status;
      document.querySelectorAll("[data-status]").forEach((item) => item.classList.toggle("active", item === button));
      render();
    });
  });

  document.querySelector("#resetFilters").addEventListener("click", () => {
    state.query = "";
    state.category = "all";
    state.priority = "all";
    state.status = "all";
    searchInput.value = "";
    heroSearch.value = "";
    priorityFilter.value = "all";
    document.querySelectorAll("[data-status]").forEach((item) => item.classList.toggle("active", item.dataset.status === "all"));
    renderCategoryRail();
    render();
  });

  document.querySelector("#focusTopTen").addEventListener("click", () => {
    state.query = "top-pick";
    searchInput.value = "top-pick";
    heroSearch.value = "top-pick";
    render();
    document.querySelector("#explore").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.querySelectorAll("[data-quick-category]").forEach((button) => {
    button.addEventListener("click", () => {
      state.query = "";
      searchInput.value = "";
      heroSearch.value = "";
      state.category = button.dataset.quickCategory;
      renderCategoryRail();
      render();
      document.querySelector("#explore").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-global-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.globalFilter = button.dataset.globalFilter;
      document.querySelectorAll("[data-global-filter]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      renderGlobal();
    });
  });

  repoSearch.addEventListener("input", (event) => {
    state.repoQuery = event.target.value.trim().toLowerCase();
    renderRepositories();
  });

  motionControl.addEventListener("click", () => {
    state.reduced = !state.reduced;
    persistMemory();
    applyMotionPreference();
  });
}

function renderGlobal() {
  const filtered = globalSpotlights.filter((item) => state.globalFilter === "all" || item.mode === state.globalFilter);
  globalGrid.innerHTML = filtered.map((item, index) => `
    <article class="global-card global-${item.mode}">
      <div class="global-art" aria-hidden="true"><span>${String(index + 1).padStart(2, "0")}</span><i></i><i></i><i></i></div>
      <div class="global-card-body">
        <div class="global-meta"><span>${item.label}</span><span>${item.role}</span></div>
        <h3>${item.title}</h3>
        <p class="global-name">${item.name}</p>
        <dl><div><dt>值得借鉴</dt><dd>${item.takeaway}</dd></div><div><dt>采用代价</dt><dd>${item.cost}</dd></div></dl>
        <div class="tag-row">${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        <a href="${item.url}" target="_blank" rel="noopener noreferrer">访问原站 <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  `).join("");
}

function renderRepositories() {
  const filtered = githubRepositories.filter((item) => [item.name, item.language, item.license, item.fit].join(" ").toLowerCase().includes(state.repoQuery));
  repoCount.textContent = `${filtered.length} 个项目`;
  document.querySelector("#mitCount").textContent = githubRepositories.filter((item) => item.license === "MIT").length;
  repoGrid.innerHTML = filtered.length ? filtered.map((item) => `
    <article class="repo-card">
      <div class="repo-rank">${String(item.rank).padStart(2, "0")}</div>
      <div class="repo-body">
        <h3>${item.name}</h3>
        <p>${item.fit}</p>
        <div class="repo-meta"><span>★ ${item.stars.toLocaleString("zh-CN")}</span><span>${item.language}</span><span>${item.license}</span></div>
      </div>
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" aria-label="打开 ${item.name}">↗</a>
    </article>
  `).join("") : `<div class="empty-state"><strong>没有匹配的开源项目</strong><p>试试 Astro、MIT、HTML 或作品集用途。</p></div>`;
}

function applyMotionPreference() {
  const systemReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reduced = systemReduced || state.reduced;
  document.documentElement.classList.toggle("is-reduced", reduced);
  motionControl.setAttribute("aria-pressed", String(reduced));
  motionControl.querySelector("span:last-child").textContent = systemReduced ? "系统已减少动态" : reduced ? "已减少动态" : "减少动态";
  motionControl.disabled = systemReduced;
}

function renderFocus() {
  const focusStack = document.querySelector("#focusStack");
  const focusSites = sites.filter((item) => item.focus).slice(0, 10);
  focusStack.innerHTML = focusSites
    .map((item, index) => {
      const categoryName = getCategoryName(item.category);
      return `
        <div class="focus-item">
          <span class="focus-index">${String(index + 1).padStart(2, "0")}</span>
          <span><strong>${item.name}</strong><small>${categoryName} · ${item.value}</small></span>
        </div>
      `;
    })
    .join("");
}

function renderCategoryRail() {
  categoryRail.innerHTML = categories
    .map((category) => {
      const count = category.id === "all" ? sites.length : sites.filter((item) => item.category === category.id).length;
      return `<button class="category-chip ${state.category === category.id ? "active" : ""}" type="button" data-category="${category.id}">${category.name}<small>${count}</small></button>`;
    })
    .join("");

  categoryRail.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      renderCategoryRail();
      render();
    });
  });
}

function renderCollections() {
  collectionGrid.innerHTML = categories
    .filter((category) => category.id !== "all")
    .map((category) => {
      const count = sites.filter((item) => item.category === category.id).length;
      return `
        <article class="collection-card">
          <strong>${category.name}</strong>
          <p>${category.intent}</p>
          <button type="button" data-jump-category="${category.id}">${count} 个资源</button>
        </article>
      `;
    })
    .join("");

  collectionGrid.querySelectorAll("[data-jump-category]").forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.jumpCategory;
      renderCategoryRail();
      render();
      document.querySelector("#explore").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function render() {
  const filtered = sites.filter(matchesFilters);
  resultCount.textContent = `${filtered.length} 个结果`;
  siteGrid.innerHTML = "";

  if (!filtered.length) {
    siteGrid.innerHTML = `<div class="empty-state"><strong>没有匹配结果</strong><p>换一个关键词，或重置筛选重新探索。</p></div>`;
    return;
  }

  filtered.forEach((item) => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.querySelector("h3").textContent = item.name;
    node.querySelector(".summary").textContent = item.summary;
    node.querySelector(".use").textContent = item.use;
    node.querySelector(".audience").textContent = item.audience;
    node.querySelector(".value").textContent = item.value;
    node.querySelector(".priority").textContent = "⭐".repeat(item.priority);
    node.querySelector(".category-pill").textContent = getCategoryName(item.category);

    const badge = node.querySelector(".status-badge");
    badge.textContent = statusLabel(item.status);
    badge.classList.add(item.status);

    const saveButton = node.querySelector(".save-button");
    const isSaved = state.saved.has(item.id);
    saveButton.dataset.save = item.id;
    saveButton.classList.toggle("saved", isSaved);
    saveButton.setAttribute("aria-pressed", String(isSaved));
    saveButton.setAttribute("aria-label", `${isSaved ? "取消收藏" : "收藏"} ${item.name}`);
    saveButton.textContent = isSaved ? "♥" : "♡";
    saveButton.addEventListener("click", () => toggleSave(item));

    const tagRow = node.querySelector(".tag-row");
    tagRow.innerHTML = item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");

    const visitLink = node.querySelector(".visit-link");
    if (item.url) {
      visitLink.href = item.url;
      visitLink.addEventListener("click", () => markRecent(item));
    } else {
      visitLink.removeAttribute("href");
      visitLink.classList.add("disabled");
      visitLink.textContent = item.status === "pending" ? "待核验" : "暂无链接";
    }

    siteGrid.appendChild(node);
  });
}

function matchesFilters(item) {
  if (state.category !== "all" && item.category !== state.category) return false;
  if (state.priority !== "all" && item.priority !== Number(state.priority)) return false;
  if (state.status !== "all" && item.status !== state.status) return false;

  if (!state.query) return true;
  if (state.query === "top-pick") return item.focus;

  const haystack = [
    item.name,
    getCategoryName(item.category),
    item.summary,
    item.use,
    item.audience,
    item.value,
    item.tags.join(" "),
    item.status,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(state.query);
}

function toggleSave(item) {
  if (state.saved.has(item.id)) {
    state.saved.delete(item.id);
  } else {
    state.saved.add(item.id);
  }
  persistMemory();
  renderMemory();
  render();
}

function markRecent(item) {
  state.recent = [item, ...state.recent.filter((recent) => recent.id !== item.id)].slice(0, 5);
  persistMemory();
  renderMemory();
}

function renderMemory() {
  const savedItems = sites.filter((item) => state.saved.has(item.id));
  savedList.className = savedItems.length ? "mini-list" : "empty-state";
  savedList.innerHTML = savedItems.length
    ? savedItems.map((item) => `<div class="mini-item"><strong>${item.name}</strong><span>${"⭐".repeat(item.priority)}</span></div>`).join("")
    : `<strong>尚未收藏</strong><p>点击卡片上的收藏按钮后，这里会成为你的短名单。</p>`;

  recentList.className = state.recent.length ? "mini-list" : "empty-state";
  recentList.innerHTML = state.recent.length
    ? state.recent.map((item) => `<div class="mini-item"><strong>${item.name}</strong><span>${getCategoryName(item.category)}</span></div>`).join("")
    : `<strong>还没有访问记录</strong><p>访问按钮会把站点加入最近浏览，方便回到刚研究过的资料。</p>`;
}

function loadMemory() {
  try {
    const saved = JSON.parse(readPreference("design-atlas-saved", "[]"));
    const recentIds = JSON.parse(readPreference("design-atlas-recent", "[]"));
    const reduced = JSON.parse(readPreference("design-atlas-reduced", "false"));
    state.saved = new Set(saved.filter((id) => sites.some((item) => item.id === id)));
    state.recent = recentIds.map((id) => sites.find((item) => item.id === id)).filter(Boolean);
    state.reduced = reduced === true;
  } catch {
    state.saved = new Set();
    state.recent = [];
    state.reduced = false;
  }
}

function persistMemory() {
  writePreference("design-atlas-saved", JSON.stringify([...state.saved]));
  writePreference("design-atlas-recent", JSON.stringify(state.recent.map((item) => item.id)));
  writePreference("design-atlas-reduced", JSON.stringify(state.reduced));
}

function readPreference(key, fallback) {
  let localValue = null;
  try {
    localValue = localStorage.getItem(key);
  } catch {
    // Some embedded or privacy-restricted browsers disable Web Storage.
  }
  if (localValue !== null) return localValue;
  const cookie = document.cookie.split("; ").find((item) => item.startsWith(`${encodeURIComponent(key)}=`));
  if (cookie) return decodeURIComponent(cookie.split("=").slice(1).join("="));
  try {
    const tabMemory = JSON.parse(window.name || "{}");
    if (tabMemory.__designAtlas === true && typeof tabMemory[key] === "string") return tabMemory[key];
  } catch {
    // Ignore malformed state from unrelated pages in the same tab.
  }
  return fallback;
}

function writePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Cookie and tab-memory fallbacks below keep the feature usable.
  }
  try {
    document.cookie = `${encodeURIComponent(key)}=${encodeURIComponent(value)}; Max-Age=31536000; Path=/; SameSite=Lax`;
  } catch {
    // Cookie access can also be blocked in hardened environments.
  }
  let tabMemory = {};
  try {
    tabMemory = JSON.parse(window.name || "{}");
  } catch {
    tabMemory = {};
  }
  window.name = JSON.stringify({ ...tabMemory, __designAtlas: true, [key]: value });
}

function getCategoryName(categoryId) {
  return categories.find((category) => category.id === categoryId)?.name || categoryId;
}

function statusLabel(status) {
  return {
    verified: "已确认",
    pending: "待核验",
    historic: "历史站点",
  }[status];
}

init();
