# 研究方法与边界

核查日期：2026-12-13（Asia/Shanghai）。

## 设计资源目录主题

2026-12-13（Asia/Shanghai）通过 GitHub Search API 重新检索 `topic:design-resources fork:false archived:false`，按 Stars 降序取第 1 页 20 项。结果共 143 项，`incomplete_results=false`。所有名次包含在[原始排序与逐项用途](./design-resources.js)，与[动态查询](https://github.com/search?q=topic%3Adesign-resources+fork%3Afalse+archived%3Afalse&type=repositories&s=stars&o=desc)可能随日期变化。保留主题中关联较弱的结果，例如通用数字档案，说明使用边界。

| 重点参照 | 应用到本站 |
| --- | --- |
| [OS Design Directory](https://github.com/opensesh/OS_design-directory) | 切换网格与列表时保留筛选范围 |
| [350 Layout Compositions](https://github.com/nevertoday/350-layout-compositions) | 用封面浏览，保留可持续识别的收藏 ID |
| [Awesome Design Stack](https://github.com/fluyeporlaweb/awesome-design-stack) | 让用户按实际用途查找资源 |
| [massdx/design-atlas](https://github.com/massdx/design-atlas) | 对照标签与目录检索。同名独立项目，无代码依赖 |

按 Stars 的顺序适合定位热门候选。本站的编辑选择另看任务相关性、来源和能否提取具体设计方法。未逐个安装或运行仓库。项目许可字段为查询时的元数据。

## 作品集搭建主题

- 查询：`topic:portfolio-website fork:false archived:false`
- 排除：fork 与 archived 仓库
- 排序：GitHub Search API，Stars 降序
- 实际命中：30,426；`incomplete_results=false`
- 原榜：[GitHub Search](https://github.com/search?q=topic%3Aportfolio-website+fork%3Afalse+archived%3Afalse&type=repositories&s=stars&o=desc)
- 快照：[`github-top20.json`](./github-top20.json)

主题标签由仓库维护者标注，结果偏学术主页与开发者模板，可能遗漏未打标签的优秀设计师个人站。Stars 是发现候选的热度信号，不是质量、维护、许可、可访问性或求职效果评分。

深读时重点参考 `RyanFitzgerald/devportfolio`、`codewithsadee/vcard-personal-portfolio`、`albinotonnina/albinotonnina.com`，并以 Bruno Simon 原站与公开仓库、Apple HIG 作为补充原件。源码可见不等于可随意复制；许可、第三方素材、字体、模型和内容权利需要分别核对。

## 全球精选

使用 [Gloria Lo](https://www.glorialo.design/)、[Rauno Freiberg](https://rauno.me/craft)、[Dennis Snellenberg](https://dennissnellenberg.com/)、[Lusion](https://lusion.co/)、[Yuta Abe](https://yutaabe.com/)、[Bruno Simon](https://bruno-simon.com/) 六个原站作为表达方式对照，分别观察内容结构、微交互、页面过渡、局部图形增强和沉浸式体验。它们是与本任务相关的精选参考，不是“全球前六”或统一质量排名。

新增 16 条资源，完整 URL 与用途见 [catalog.js](../catalog.js)。五位个人创作者和一家工作室的六个案例与这 16 条合并为全球精选栏目，均已计入目录。

- 游戏体验参考 [Game Accessibility Nexus](https://www.gameaccessibilitynexus.com/)、[Can I Play That?](https://caniplaythat.com/) 与 [SpecialEffect](https://www.specialeffect.org.uk/)。
- 座舱交互参考 [CarPlay](https://developer.apple.com/design/human-interface-guidelines/carplay)、[Polestar 4 美国版手册](https://www.polestar.com/us/manual/polestar-4/2025/) 与 [Model 3 美国版手册](https://www.tesla.com/ownersmanual/model3/en_us/)。功能须以对应地区、车型和版本为准。
- 设计系统与可访问性包括 [GOV.UK](https://design-system.service.gov.uk/)、[USWDS](https://designsystem.digital.gov/)、[The A11Y Project](https://www.a11yproject.com/) 与 [UI Guideline](https://www.uiguideline.com/)。
- 视觉与个人站包括 [HOVERSTAT.ES](https://www.hoverstat.es/)、[Curated Design](https://www.curated.design/)、[HUDS+GUIS](https://www.hudsandguis.com/)、[Jonathan Yuen](https://www.jonathanyuen.com/)、[Josh W. Comeau](https://www.joshwcomeau.com/) 和 [Sara Soueidan](https://www.sarasoueidan.com/)。

[UI Garage](https://www.uigarage.net/) 有关闭说明，列为历史资料。Sector 32 原站发生跨域跳转，改为 [Communication Arts 的历史报道](https://www.commarts.com/webpicks/sector-32)。原有 portfolio-case-study-generator 话题页改为与用途相符的 [SonwaneyY 同名仓库](https://github.com/SonwaneyY/portfolio-case-study-generator)，旧收藏作者尚无法从原名唯一判定。链接收录不保证每个地区都可访问，也不表示内容全部免费。

## Apple 视觉方向

网站采用系统字体、清晰层级、留白、渐进披露、克制操作蓝和目的性动效。参考的是 Apple Human Interface Guidelines 中关于布局、字体、色彩和动效的原则，不复制 Apple 页面、商标、下载字体或具体原生尺寸规范。

- [Apple HIG Layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- [Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- [Apple HIG Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- [Apple HIG Color](https://developer.apple.com/design/human-interface-guidelines/color)

## 内容边界

- 未确认的网址不补造链接。
- 参考 [App Store](https://www.apple.com/app-store/) 的编辑推荐层级和 [One Page Love](https://onepagelove.com/) 的预览方式。本站封面使用生成插画和 CSS 图形，属于导览示意。
- 原站可访问、仓库有 Stars 或 API 有许可字段，都不能证明实际招聘效果或完整权利状态。
- 收藏、最近浏览和减少动态仅保存在当前浏览器，不跨设备同步。

