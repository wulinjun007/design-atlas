# Folio Index：来源与对标

网站制作与新资源检查：2026-12-13 Asia/Shanghai。431条主库的原始检查：2026-11-07。两者不混同。

## 视觉与交互

- [Apple中国官网](https://www.apple.com.cn/)：检查实际内容层级、标题、留白与操作层次，只迁移清晰性，不复用品牌、商标与产品图。
- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/)：排版、分组、适配与渐进披露。原生平台pt不直接套成Web px。
- [List.js](https://listjs.com/)：列表搜索、筛选、排序、分页的具体功能；本网站自行实现，无第三方运行时依赖。
- [Pagefind](https://pagefind.app/)：静态站点搜索及过滤。431条规模采用本地JSON检索，不引入其索引器，不声称安装或性能实测Pagefind。
- 用户已有Design Atlas为84个综合入口，纳入范围不同；本次保留原站，独立发布个人站阶段库。

## 本次GitHub候选与深读

查询 `portfolio website in:description archived:false fork:false`，公开GitHub Search REST按Star降序前20，命中410,618，日期2026-12-13。前20为指定查询下的热度样本，不是全球交互作品集排名。[原榜](https://github.com/search?q=portfolio+website+in%3Adescription+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc)。[可编辑结果](github-top20.csv)，[检索元数据](github-search-method.json)。未运行全部候选仓库。

| 深读原件 | 本站采用 | 不迁移与限制 |
|---|---|---|
| [academicpages](https://github.com/academicpages/academicpages.github.io) README | 内容与发布分离；GitHubPages路径核验 | 学术履历结构不替代设计决策；模板更新有冲突风险 |
| [vcard-personal-portfolio](https://github.com/codewithsadee/vcard-personal-portfolio) README与演示入口 | 原生静态实现；桌面、手机分别测试 | 不复用图片；其响应式宣称不证明本站通过 |
| [portfolio-ideas](https://github.com/Evavic44/portfolio-ideas) README | 作者、原站、案例入口可追溯 | 开发者偏差；收录不自动代表交互质量 |
| [playground-macos](https://github.com/Renovamen/playground-macos) README | 界面层级、操作反馈 | 不模拟完整桌面多窗口；不复用苹果图标和壁纸 |
| [astrofy](https://github.com/manuelernestog/astrofy) README | 内容集合、详情、分页与配置分离 | 不引入商店与额外依赖；未运行其构建 |

## 全球一手资料

[12条来源与范围](global-sources.csv)，四领域各3条；已读取发布者公开原件并记录限制。HTTP200只证明当次请求可达，不证明效果或认证。ISA仅公开概览，Siemens部分路径未开放，TransportCanada为自愿建议。它们不计个人站数量。

## 已知缺口

原研究全部四类低于500；未重新逐站检查431链接；多数指标和贡献是作者自述；未完成行业评审、真实读者任务测试或求职效果验证。地区、英语来源、搜索引擎与保密披露存在偏差。
