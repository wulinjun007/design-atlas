# 字样库 · 调研与验收

检索日期为 2026-12-13（北京时间）。设计服务于设计提案、作品集封面、Figma 试排和 HMI 概念稿，优先解决中文标题够粗、英文封面有辨识度、数字变化时能否对齐三个问题。来源包括用户提供的现有字体包与搭配图、GitHub 上游、字体发布者和全球排版资料。

## 可复查的 GitHub 检索

- 查询 `topic:font archived:false fork:false stars:>100`，按 Stars 降序取前 20 项。快照总匹配 460，API 的 `incomplete_results` 为 `false`。[打开 GitHub 原查询](https://github.com/search?q=topic%3Afont+archived%3Afalse+fork%3Afalse+stars%3A%3E100&type=repositories&s=stars&o=desc) · [REST 查询](https://api.github.com/search/repositories?q=topic%3Afont+archived%3Afalse+fork%3Afalse+stars%3A%3E100&sort=stars&order=desc&per_page=20&page=1)
- 保留检索的原始前 20 顺序和 Star 数量，同时标注字体、图标库、索引、开发工具等用途。Star 代表该时点在此搜索范围内的社区关注度，字体取舍还要看真实字形、授权和用例。[网站快照](https://wulinjun007.github.io/design-atlas/open-type-atlas/#ranking) · [快照数据](./research.js)
- GitHub 标签依赖项目自行添加，榜单存在语言、标签和受众偏差。站内全球资源以文字体系和使用场景扩展检索覆盖。[W3C 全球文字资料](https://www.w3.org/International/typography/) · [Fonts In Use](https://fontsinuse.com/)

## 主要参考与转化

| 主参考 | 观察 | 网站对照 |
| --- | --- | --- |
| [Apple Mac](https://www.apple.com/mac/) · [Typography HIG](https://developer.apple.com/design/human-interface-guidelines/typography) | 大标题和留白组织层级，交互入口信息直接 | 首屏独立对齐三种字样，导航和过滤采用低密度和清晰焦点 |
| [Inter](https://rsms.me/inter/) | OpenType 的等宽数字和斜线零用于界面细节 | 用浏览器实际测量 0–9 以及两组数字串 |
| [思源黑体](https://github.com/adobe-fonts/source-han-sans) | 区分 CJK 地区构建，含多个字重 | 比较简中正文和 900 粗字，独立提供繁中与日、韩字样 |
| [得意黑](https://github.com/atelier-anchor/smiley-sans) | 窄幅、倾斜的中文展示字 | 与思源黑体并排，文案相同，展示两种标题节奏 |
| [Maple Mono](https://github.com/subframe7536/maple-font) | 关注中西文编程规格与宽度关系，提供 CN 发行包 | 参数卡片帮助检查工程规格、数字与单位的混排 |

## 授权与网页用字

- [SIL OFL 1.1 官方 FAQ](https://openfontlicense.org/ofl-faq/)允许创作及发布作品。随站点发布的 OFL 样张各自保留版权和许可，派生字体内部名称统一使用 Atlas Preview。字体卡链接到完整桌面版本。
- [IPA Font License 1.0 原文](https://github.com/lxgw/LxgwNeoXiHei/blob/main/LICENSE.md)与 [ITF FFL 原文](https://www.fontshare.com/licenses/itf-ffl)是另外两类许可，网站提供官方入口。按使用目的核查文件再分发、同捆和修改条款。
- 网页样张可测试常用文字。以线上样张的实际编码表判断缺字。完整桌面字体、权重样式以及 Figma 使用情况可因下载版本和平台而异。
- 英文的 [Anton SC](https://fonts.google.com/specimen/Anton+SC) 和 [Big Shoulders Display SC](https://github.com/google/fonts/tree/97b86ff6f36da243cc5de16185f9e82eebec2970/ofl/bigshouldersdisplaysc) 的 SC 指 Small Caps。[Black Han Sans](https://github.com/zesstype/Black-Han-Sans) 的设计目标是韩文粗标题。本站使用的 Google Fonts 版本含基本拉丁字母和 0–9，GB2312 一级汉字覆盖为 0。
- 仪表样张用于概念方案。车载界面在实际硬件和驾驶场景下的识读能力须单独验证。[Android 车载设计原则](https://developer.android.com/design/ui/cars/guides/foundations/design-principles)

## 验收记录

见 [QA.md](./QA.md)。
