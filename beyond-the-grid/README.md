# Beyond the Grid · 交互作品集图鉴

一份可浏览的设计研究：从 [nesterov.space](https://nesterov.space/) 出发，收集把个人作品集做成房间、媒介、桌面系统与可探索世界的真实网站。每个案例都有浏览器实拍截图、原站、作者来源、内容映射、可借鉴方法和验证边界。另列出可研究实现方式的 GitHub 项目。

**在线网站：** https://wulinjun007.github.io/design-atlas/beyond-the-grid/

## 内容与使用

- 14 个原作者网站，支持分类筛选和文字搜索；点击“拆解思路”查看证据与原站。
- 3 组截图标注，把“画面中的物件 → 对应内容 → 浏览路径”并排展示；标注是本站分析，不是原站可点热点。
- 5 个相关 GitHub 仓库，前 4 个附对应官网首页截图。Star 只用于发现候选，并非质量排名。
- 4 条可迁移的设计方法，以及一份面向游戏交互设计作品集的内容映射建议。该建议尚未实施到用户自己的作品集。
- 所有截图的采集状态和日期写在图片旁。`点击入口后` 的画面没有标作初次打开就可见的首屏。

本网站是静态 HTML/CSS/JavaScript，无框架、追踪脚本或运行时依赖。部署在 `design-atlas` 仓库 `main` 分支的 `beyond-the-grid/` 子目录；本地可运行 `python3 -m http.server 4173` 后访问 `http://localhost:4173/`。

## 研究依据

- [GitHub 前 20 原榜及五个深看仓库](research/github-benchmark.md)：2026-12-13，以 `topic:portfolio topic:threejs` 查询，GitHub Star 降序；记录完整原榜、许可证及适用性判断。
- [GitHub 设计系统前 50 与动效基准](research/design-top50.md)：2026-12-13，以 `topic:design-system` 查询并保留 Star 原榜；深看五个仓库的组件行为、动效规范和适用边界。
- [全球增补案例与作者来源](research/global-sources.md)：原站截图与作者的一手制作文、项目说明。
- [Apple 风格设计方向与验收项](research/design-direction.md)：借鉴清晰层级、宽松留白、明确行动和克制动效；不使用 Apple 的商标或照搬其页面。
- [浏览器检查结果](qa/evidence.json)：桌面与手机截图、筛选和弹窗等功能的可复核结果。

## 素材与许可

`assets/screenshots/` 是对各原作者网站的浏览器实拍，用于此图鉴的设计评论与来源指认。页面加载压缩的 WebP 副本，PNG 采集文件保留供画面对照。原网站、图像、商标、3D 模型与文字的权利归各自权利人；**本仓库不授予这些第三方素材的复用权**。每张截图对应原站和作者来源，见 `data.js`。如涉及权益问题，可通过 GitHub Issues 指出具体文件和原始网址，以便核查与处理。

本站原创 HTML、CSS、JavaScript 遵循 `design-atlas` 仓库根目录的 [MIT 软件许可证](https://github.com/wulinjun007/design-atlas/blob/main/LICENSE)；该许可证不覆盖此处对第三方网站的截图。请勿将所列第三方仓库的 MIT 许可理解成其个人图片、模型或文案也可自由使用。本图鉴与 Apple 及所收录作者无关联。
