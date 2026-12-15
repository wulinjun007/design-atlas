# Design Atlas · 设计灵感库

[打开网站](https://wulinjun007.github.io/design-atlas/) · [全球精选](https://wulinjun007.github.io/design-atlas/#global) · [GitHub 项目](https://wulinjun007.github.io/design-atlas/#opensource) · [字体图鉴](https://wulinjun007.github.io/design-atlas/open-type-atlas/) · [交互作品集图鉴](https://wulinjun007.github.io/design-atlas/beyond-the-grid/) · [Folio Index](https://wulinjun007.github.io/design-atlas/folio-index/)

按设计任务浏览作品集、真实产品流程、游戏交互、汽车座舱、网页灵感、设计系统、求职案例、建站工具和创意个人站。

- 100 条目录记录，含 94 条常规链接、2 条历史资料、3 个待核验名称、1 条独立建站思路。保留最初 80 条及上版增补的 4 条，再加入 16 条全球资源。
- 10 项编辑精选，6 个交互与作品表达案例。精选与目录共享收藏和最近浏览。
- GitHub 两个主题各 20 个仓库，按 2026-12-13 快照中的 Stars 排序。详细查询、原站和限制见[研究记录](./research/README.md)。

## 浏览

按 ⌘ K 或 Ctrl K 进入搜索，用空格组合关键词。首页可同时搜索网站和两个 GitHub 主题。点击名称查看用途、受众和核心价值，点击箭头访问来源。选中标签可查找相似资源。筛选面板支持推荐指数、链接状态与排序。

编辑星级表示研究优先级。GitHub Stars 只代表该查询下的仓库热度。Game UI Face、The Interface Archive、Designvault 均保留为空链接，避免同名误认。

## 本地运行与维护

直接打开 `index.html`，也可在目录执行 `python3 -m http.server 4187 --bind 127.0.0.1`，浏览器访问 [本地站点](http://127.0.0.1:4187/)。

纯静态页面，无构建依赖。GitHub Pages 使用 main 分支根目录。收藏、最近浏览、外观和减少动态偏好保存在浏览器本地。浏览器禁用存储时仅在当前页面生效。没有账号系统或第三方分析脚本。

- [catalog.js](./catalog.js) 保存目录、全球案例与作品集项目，资源名称生成旧版兼容 ID。
- [research/design-resources.js](./research/design-resources.js) 保存设计资源项目及筛选说明。
- [script.js](./script.js) 管理导航、搜索与展示，[styles.css](./styles.css) 提供响应式外观。
- [open-type-atlas/](./open-type-atlas/) 是独立维护的字体图鉴。
- [beyond-the-grid/](./beyond-the-grid/) 是独立的交互作品集图鉴，收录真实首页截图、设计拆解与可研究的 GitHub 项目。
- [folio-index/](./folio-index/) 是面向交互设计师的四领域作品集阅读索引，记录先读哪页、学什么取舍与何时不能迁移。

主视觉与四幅精选插画使用生成式图像制作，只用于编辑导览。站名、商标及原站内容归各权利人所有。源码许可见 [LICENSE](./LICENSE)。
