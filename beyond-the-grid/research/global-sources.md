# 沉浸式个人作品集：全球增补案例

核对日期：2026-12-13（Asia/Shanghai）。本页增补此前图鉴已核对的 Nesterov、Nishara、Henry Heffernan、Kalan、Ashutosh、Hardik、Parthiv、Vivek、Rishit、Trip；以下均为作者的**原站**，不是模板展示页。使用 Chromium 1440 × 900 打开首页、观察画面，并用作者本人发布的文章、案例或代码说明机制。状态只代表此次环境与时间，不保证其他设备的性能。

| 原站及设计者 | 可观察的首页与设计机制 | 对作品集可迁移的想法 | 一手证据与本次访问状态 |
| --- | --- | --- | --- |
| [Felix Rieseberg](https://felixrieseberg.com/) | 雨夜窗边的 90 年代书桌：电视、录像机、磁带和职业相关物件构成入口。每盘 VHS 是独立作品内容，电视播放其内容；右下提供 Lo-fi 文本版。 | 把“职业经历”编码为房间内真实可信的媒介；访客可看物件，也能直接点 Work。媒介是内容容器，不只是装饰。 | [作者制作记录](https://felixrieseberg.com/made-by-mechanical-means/)详细说明概念、Blender 房间、录像带模块和灯光。首页 HTTP 200；本次约 38 秒后实见完整房间与电视待播放画面。 |
| [Li Lu](https://lilu.design/) | 面向湖景的创作室，记忆柜、书树、织机／工作台、钢琴等物件分别承载作品、写作与个人兴趣；有 Show labels 与 Lo-fi。场景主体是预渲染画面加可点击热点。 | 先定义“每件物品代表什么”，再设计空间。给物件名称与直接 Work 链接，让美感和快速找案例并存。 | [作者设计与实现记录](https://lilu.design/articles/the-waterside-workshop/)明确提到受 Felix 启发，并说明自己的物件语义、预渲染和热点方案。首页 HTTP 200，18 秒内实见完整房间。属受启发后的原创内容映射，应保留这一来源关系。 |
| [Sam Bloch](https://sam-bloch.com/) | 深色 3D 工作台，显示器、吉他等六件可交互物件指向不同内容；有“Switch to Static Site”入口。2D 编辑式页面和 3D 工作台共用一套内容与路由。 | 一份案例内容做两种入口：探索型桌面吸引浏览，2D 阅读版保障招聘者快速扫描和低性能设备访问。 | [作者作品集案例](https://sam-bloch.com/projects/portfolio)写明原创设计、物件映射和双视图架构。首页 HTTP 200，本次 7 秒内实见 3D 工作台与导航。 |
| [Tjakoen Stolk · TJ’s Desk](https://portfolio.tjakoen.com/) | 首屏是可读的“浏览器窗口”；点左上角关闭按钮，当前网页后退成为房间电脑屏幕，书架、猫、台灯和窗户组成第二层场景。返回屏幕时网页状态继续存在。 | 把 3D 作为探索奖励而非内容门槛；“离开页面”可变成空间揭示。访客从房间返回时应保留已读位置与输入。 | [作者完整复盘](https://portfolio.tjakoen.com/notes/close-the-window-find-a-room/)说明用 CSS 3D、同一个实时 DOM 节点、延迟加载房间。首页 HTTP 200；本次点击 Close 后实见完整房间。 |
| [Brice Deguigne](https://www.bricelab.dev/) | 黑色模拟舱入场，按住 Space 进入；作品以舱内的实体、粒子与灯光场景出现，同时保持 Work／About／Index 文本导航。 | 游戏式入场可以为作品“定调”，但作品索引和联系按钮始终要清楚。场景规模不大，氛围可由光和运动承担。 | [作者在 Codrops 的制作文](https://tympanus.net/codrops/2026/11/25/brice-deguigne-3d-portfolio/)说明模拟舱概念、作品物体化及设备质量等级。首页 HTTP 200；本次按住 Space 约 2.5 秒后实见首个完整作品场景。 |
| [Ed Hinrichsen](https://edh.dev/) | 首页是一台近景复古 CRT，屏内有作者像素头像、自我介绍、“scroll or type help”命令提示；可在终端和网页项目内容间探索。 | 用一个与作者能力一致的交互媒介承载作品；命令行可以成为彩蛋，同时保留清楚的 Home／About／Projects／Contact。 | [作者原站项目说明](https://edh.dev/)和[源码仓库](https://github.com/edhinrichsen/retro-computer-website)说明自建 3D 电脑、简易 shell 和文件系统。首页 HTTP 200，10 秒内实见完整 CRT 画面。 |
| [Sirui Tao](https://dylantao.github.io/) | 一侧是研究主题、论文和作品的清楚文字入口，另一侧是可在 2D／3D 间切换的小世界；房间里有唱片、研究纸片、海边生活场景，并保留 Rooms／Full screen 等控制。 | 场景表达人的性格与研究主题；真正的论文、案例链接仍在同屏。2D 与 3D 共用唱片和发现状态，切换不应重置访客的探索。 | [作者的桌面场景设计记录](https://dylantao.github.io/projects/homepage-desk-scene/)详列两视图、共享状态和迭代截图。首页 HTTP 200；本次点 3D 后约 30 秒看到完整场景，载入速度值得在其他设备复核。 |

## 四站可直接转入 `data.js` 的短字段

下面四张图片均为 2026-12-13 的真实 Chromium 截图，尺寸 1440 × 900。Felix、Li Lu、Sam 为场景加载后的直接首页；Tjakoen 为在直接首页点击左上 `Close` 后的房间，不能标成首次打开时可见。字段名与现有 `data.js` 一致，`source` 指向作者一手说明。

```js
{
  id: 'felix', name: 'Felix Rieseberg', maker: 'Felix Rieseberg', category: 'room', categoryLabel: '空间 · 雨夜书桌', relation: '高度相关',
  concept: '把职业经历录进一盘盘录像带。',
  mechanism: '雨夜书桌里的电视和录像机播放作品磁带；页面同时保留 Work 导航与 Lo-fi 文本版。',
  takeaway: '让媒介承担内容结构：磁带是项目，电视是预览，文字版是快速查阅入口。',
  boundary: '截图为首页加载完成后的场景；磁带播放机制依据作者制作文，本站未逐盘操作。',
  image: 'assets/screenshots/felix.png', alt: 'Felix Rieseberg 雨夜书桌首页，CRT 电视、录像机和职业相关磁带置于窗前',
  url: 'https://felixrieseberg.com/', source: 'https://felixrieseberg.com/made-by-mechanical-means/', sourceLabel: '作者制作文',
  capture: '2026.12.13 · 直接首页加载后'
},
{
  id: 'lilu', name: 'The Waterside Workshop', maker: 'Li Lu', category: 'room', categoryLabel: '空间 · 创作室', relation: '高度相关',
  concept: '用一间创作室解释作品与人的关系。',
  mechanism: '记忆柜、书树、织机与钢琴成为内容入口；Show labels 和 Lo-fi 让探索可被跳过。',
  takeaway: '先给每件物品明确的信息职责，再渲染房间；热点名称要能直接说明点击结果。',
  boundary: '截图为直接首页；物件内容映射依据作者制作文。作者明确说明受 Felix 的房间首页启发。',
  image: 'assets/screenshots/lilu.png', alt: 'Li Lu 的湖畔创作室首页，桌面、记忆柜、书树、钢琴和湖景同屏',
  url: 'https://lilu.design/', source: 'https://lilu.design/articles/the-waterside-workshop/', sourceLabel: '作者制作文',
  capture: '2026.12.13 · 直接首页'
},
{
  id: 'sam', name: 'The Samulation', maker: 'Sam Bloch', category: 'room', categoryLabel: '空间 · 工作台', relation: '高度相关',
  concept: '同一份作品，既能读也能探索。',
  mechanism: '3D 工作台上的六件物品通向内容；Switch to Static Site 切回同内容的 2D 编辑式页面。',
  takeaway: '用共同的内容源维护 2D／3D 双入口；探索提高记忆点，文字页保证快速判断。',
  boundary: '截图为直接首页的 3D 工作台；六件物品和双视图架构依据作者案例，本站未逐件点击。',
  image: 'assets/screenshots/sam.png', alt: 'Sam Bloch 的深色 3D 工作台首页，双屏电脑、书本、猫和吉他可见',
  url: 'https://sam-bloch.com/', source: 'https://sam-bloch.com/projects/portfolio', sourceLabel: '作者案例',
  capture: '2026.12.13 · 直接首页'
},
{
  id: 'tjakoen', name: 'TJ’s Desk', maker: 'Tjakoen Stolk', category: 'room', categoryLabel: '空间 · 桌面房间', relation: '结构延伸',
  concept: '关闭网页，才发现网页住在一间房里。',
  mechanism: '点击窗口左上 Close，实时网页缩入电脑屏幕，房间随之出现；点击屏幕可返回原位置。',
  takeaway: '把空间设计成惊喜层；回到内容时保留阅读位置与输入，不让探索打断任务。',
  boundary: '截图是在首页点击 Close 后取得；同一 DOM 节点与状态保留机制依据作者复盘。',
  image: 'assets/screenshots/tjakoen.png', alt: 'Tjakoen Stolk 的桌面房间场景，电脑屏幕中仍显示其作品集网页',
  url: 'https://portfolio.tjakoen.com/', source: 'https://portfolio.tjakoen.com/notes/close-the-window-find-a-room/', sourceLabel: '作者复盘',
  capture: '2026.12.13 · 点击 Close 后'
}
```

## 两条可复用的设计线索

1. **物件有语义，空间才是信息架构。** Felix 的 VHS、Li Lu 的记忆柜／织机、Sam 的吉他，都能解释“为什么点这里会到这类内容”。建议先画“物件 → 页面／案例 → 返回路径”表，再建模。
2. **重型场景旁要有内容快路。** 这些站中 Lo-fi、Static Site、文字导航、2D／3D 切换分别承担不同的快捷入口。对游戏交互设计作品集，招聘者应能直接看到项目职责、问题、决策、结果与证据；场景负责建立记忆点。

## 延伸候选与边界

- [ITom / Tomasz Szmajda](https://itomdev.com/) 的[作者制作文](https://tympanus.net/codrops/2026/06/11/sketching-the-impossible-a-3d-portfolio-built-without-a-single-3d-model/)很值得研究：纸张撕开进入手绘走廊，门通向不同内容，成就提示承担操作教学；[源码](https://github.com/ITomPoland/portfolio-itom)可核对。首次检查约 18 秒仍停在 6% 加载层；随后独立复测等待约 80 秒，实见手绘 Portfolio 门庭并截图。站内后续房间未继续逐一检查，加载时间也提示应在不同设备上复核性能。
- [ULTRAGRID / Thibaut Oung](https://ultragrid.studio/) 的[作者文章](https://tympanus.net/codrops/2026/09/30/ultragrid-portfolio/)说明 3D 办公室和五个关注点；本次 HTML、信息卡和菜单显示，但 WebGL 主画面是黑底，故不把它算作已核实完整首页。
- [Antoine Wodniack](https://wodniack.dev/) 有[作者源码](https://github.com/AntoineW/AW-2025-Portfolio)，本次完整显示红黑动态线条首页；它是高质量的字体与生成图形作品集参考，但没有类似 Nesterov 的空间物件映射，适合作视觉语言的侧向参考。
- [Prasetyo Aji M.](https://prasetyoam.vercel.app/) 在[作者的 three.js 论坛说明](https://discourse.threejs.org/t/my-portfolio-as-an-interactive-3d-desk/98785)中介绍 3D 桌面和 Lite 版；本次站点 HTTP 200、页面元素可读，但 12 秒仍停加载画面。作品刚于 2026-12-09 发布，可留待下次复核。

## 检索记录与后续发现入口

2026-12-13 使用 GitHub Search API 查询 [`3d portfolio in:name,description`，按 stars 降序取前 20](https://api.github.com/search/repositories?q=3d+portfolio+in%3Aname%2Cdescription&sort=stars&order=desc&per_page=20)。返回的前 20 依次为 `adrianhajdin/project_3D_developer_portfolio`、`fireship-io/threejs-scroll-animation-demo`、`Naresh-Khatri/3d-portfolio`、`adrianhajdin/3D_portfolio`、`MoncyDev/Portfolio-Website`、`adrianhajdin/threejs-portfolio`、`ladunjexa/reactjs18-3d-portfolio`、`adrianhajdin/3d-portfolio`、`0xFloyd/Portfolio_2020`、`ITomPoland/portfolio-itom`、`liyupi/awesome-vibe-coding-websites`、`akashrmalhotra/3d-portfolio`、`codebucks27/Next.js-Creative-Portfolio-Website`、`ForrestKnight/3d-portfolio`、`Abhiz2411/3D-interactive-portfolio`、`sanidhyy/3d-portfolio`、`safak/3d-animated-portfolio`、`Ali-Sanati/Portfolio`、`AlexGeControl/3D-Point-Cloud-Analytics`、`VinayMatta63/threejs-portfolio`。这个排名混有教程、模板和聚合库；星数只能用于发现，不能替代作者身份、原站可用性或设计质量核验。ITom 是其中与本任务直接相关的作者原站源码。

持续发现原创案例可查看 [Codrops 作者制作文](https://tympanus.net/codrops/)、[three.js Showcase 论坛](https://discourse.threejs.org/c/showcase/7)、[Awwwards](https://www.awwwards.com/) 与 [GSAP Showcase](https://gsap.com/showcase/)。平台只用于发现候选；每站仍要回到原站、作者说明和实际画面核对。
