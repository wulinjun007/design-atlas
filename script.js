"use strict";

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const paths = {
  bookmark: "M6 3.5h12a1 1 0 0 1 1 1v16.4l-7-4.6-7 4.6V4.5a1 1 0 0 1 1-1Z",
  clock: "M3 5v5h5M3.4 10a9 9 0 1 1 1.3 7M12 7v5l3 2",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  moon: "M21 14A9.1 9.1 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z",
  left: "m14.5 5-7 7 7 7", right: "m9.5 5 7 7-7 7", down: "m5 9 7 7 7-7",
  arrow: "M5 19 19 5M6 5h13v13", search: "M18.5 10.5a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM16.5 16.5 22 22",
  x: "M5 5l14 14M19 5 5 19", filter: "M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",
  list: "M3 5h.5M3 12h.5M3 19h.5M8 5h13M8 12h13M8 19h13",
  grid: "M4 3h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1V4q0-1 1-1zm10 1q0-1 1-1h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1zM4 14h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1zm10 1q0-1 1-1h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1z",
  star: "m12 2.2 3 6.1 6.8 1-4.9 4.8 1.2 6.8L12 17.7l-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1Z",
  check: "m4 13 5 5L20 6", code: "m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"
};
function icon(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
$$("[data-icon]").forEach(node => node.outerHTML = icon(node.dataset.icon));
function esc(value) {
  return String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
}
const groupNames = {all:"全部", portfolio:"综合作品集", ux:"UI/UX", game:"游戏 UI", hmi:"HMI 座舱", visual:"网页灵感", system:"设计系统", career:"案例与求职", builder:"作品集搭建", creative:"创意个人站", github:"GitHub"};
const globals = {all:"全部", "2d":"2D 与微交互", hybrid:"局部 3D", "3d":"沉浸式 3D", more:"更多全球资源"};
const statusNames = {pending:"待核验", historic:"历史归档", concept:"搭建思路"};
const features = [
  ["Awwwards","获奖网站与创意交互"],
  ["Mobbin","真实产品界面与用户流程"],
  ["Game UI Database","游戏界面与 HUD 设计"],
  ["Apple Human Interface Guidelines","Apple 平台设计规范"],
  ["Bestfolios","产品设计师作品集与简历","B."],
  ["Page Flows","从注册到付费的操作录像","Page Flows"],
  ["Interface In Game","游戏菜单、操作与动态反馈","In Game"],
  ["Godly","创意网页与动效案例","Godly"],
  ["Material Design 3","组件状态与设计令牌","M3"],
  ["Bruno Simon","可驾驶探索的 3D 作品集","Bruno"]
].map(([name,line,art],index) => ({item: sites.find(s => s.name === name), line, art, index}));
const projects = [designResources.items,githubRepositories].flatMap((group,idx) =>
  group.map(r => ({
    ...r, category:"github", id:"repo-"+slugify(r.name), type:idx ? "portfolio":"design",
    status:"linked", summary:r.fit, value:r.fit,
    audience:idx ? "搭建个人站的设计师、前端开发者":"设计师、设计资源库维护者",
    use:idx ? "对照首页结构、项目层级与本地构建要求。":"查看目录、收录标准与原始资料的使用条款。",
    tags:[idx ? "作品集":"设计资源",r.language,r.license].filter(Boolean)
  }))
);
const library = [...sites, ...projects];
const records = new Map(library.map(s => [s.id,s]));
const newResources = sites.slice(84);
const spotlights = new Map(globalSpotlights.map(s => [s.name,s]));
const selected = globalSpotlights.map(g => sites.find(s => s.name === g.name));
const pages = {
  explore:["设计灵感库","探索全球作品集、设计资源与开源项目","全部资源"],
  global:["全球精选","从个人作品集到创意工作室，拆解交互与叙事手法。","精选案例"],
  opensource:["GitHub 项目","两个主题各收录 20 个项目，按 Stars 降序排列。","项目索引"],
  saved:["我的收藏","收藏保存在当前浏览器，随时回来继续研究。","已收藏"],
  recent:["最近浏览","按最近查看顺序排列，仅保留在当前浏览器。","浏览记录"],
  "featured-all":["编辑精选","从作品集结构、游戏交互到设计规范，先看这十个。","精选资源"]
};
let timer;
function toast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("visible");
  clearTimeout(timer);
  timer = setTimeout(() => $("#toast").classList.remove("visible"),2000);
}
function read(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem("design-atlas-"+key));
    return value ?? fallback;
  } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem("design-atlas-"+key,JSON.stringify(value)); }
  catch { toast("此浏览器未开启本地存储，更改仅在本页有效"); }
}
function readList(key) {
  const ids = read(key,[]);
  return Array.isArray(ids) ? [...new Set(ids.filter(id => records.has(id)))] : [];
}
const state = {
  page:"explore", group:"all", query:"", tag:"", limit:12,
  saved:readList("saved"), recent:readList("recent"),
  view:read("view","grid") === "list" ? "list":"grid",
  dark:read("theme","light") === "dark", reduced:read("reduced",false) === true
};
const input = $("#search");
const rail = $("#rail");
const detail = $("#detail");
const prefs = matchMedia("(prefers-reduced-motion: reduce)");
function appearance() {
  document.documentElement.dataset.theme = state.dark ? "dark":"light";
  document.documentElement.classList.toggle("reduced",prefs.matches || state.reduced);
  $("#theme").innerHTML = icon(state.dark ? "sun":"moon");
  $("#theme").title = state.dark ? "切换浅色":"切换深色";
  $("#theme").setAttribute("aria-label",$("#theme").title);
  $("#motion").disabled = prefs.matches;
  $("#motion").setAttribute("aria-pressed",String(state.reduced || prefs.matches));
  $("#motion").textContent = prefs.matches ? "系统已减少动态":state.reduced ? "已减少动态 ✓":"减少动态";
}
function saveButton(s) {
  const on = state.saved.includes(s.id);
  return `<button class="save circle" aria-label="${on?"取消收藏":"收藏"} ${esc(s.name)}" aria-pressed="${on}" data-save="${s.id}">${icon("bookmark")}</button>`;
}
function refreshSaves() {
  $("#savedCount").textContent = state.saved.length || "";
  $$("[data-save]").forEach(btn => {
    const s = records.get(btn.dataset.save);
    const active = state.saved.includes(s.id);
    btn.setAttribute("aria-pressed",String(active));
    btn.title = (active ? "取消收藏 ":"收藏 ")+s.name;
    btn.setAttribute("aria-label",btn.title);
  });
}
function track(id) {
  state.recent = [id,...state.recent.filter(x => x !== id)].slice(0,60);
  save("recent",state.recent);
}
function external(s,label = "访问") {
  if (!s.url) return `<span class="status">${statusNames[s.status]}</span>`;
  if (s.name === "Sector 32") label = "查看报道";
  if (s.name === "UI Garage") label = "查看旧站";
  return `<a class="visit" data-visit="${s.id}" target="_blank" rel="noopener noreferrer" href="${esc(s.url)}" aria-label="${label} ${esc(s.name)}">${label}${icon("arrow")}</a>`;
}
function cover(f) {
  return `<div class="art art${f.index}" aria-hidden="true">${f.index===0?"W.":f.art||""}</div>`;
}
function railItem(f) {
  const s = f.item;
  const name = s.name.startsWith("Apple ") ? "Apple HIG":s.name;
  return `<article class="feature">
    ${cover(f)}${saveButton(s)}
    <h3><button data-detail="${s.id}">${esc(name)}</button><a data-visit="${s.id}" href="${esc(s.url)}" aria-label="访问 ${esc(s.name)}" target="_blank" rel="noopener noreferrer">${icon("arrow")}</a></h3>
    <p>${f.line}</p></article>`;
}
function updateRail() {
  if ($("#featured").hidden) return;
  $("#prev").disabled = rail.scrollLeft < 2;
  $("#next").disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
}
function slide(dir) {
  const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
  rail.scrollBy({left:dir*step*Math.max(1,Math.round(rail.clientWidth/step)),behavior:prefs.matches || state.reduced ? "instant":"smooth"});
}
const logos = {
  Behance:["Bē","#095cff"],Dribbble:["Dr","#d52d73"],"站酷 ZCOOL":["Z","#ffcc00","#171717"],
  Bestfolios:["B.","#121214"], Awwwards:["W.","#151515"], "Figma Community":["Fi","#7335ec"],UI8:["8","#663edf"],
  Mobbin:["M","#161616"], "Page Flows":["P","#155ef6"],Refero:["R","#e74711"],SaaSFrame:["S","#4558d5"],
  "Game UI Database":["G","#235d52"], "Interface In Game":["IG","#ea6328"],"Apple Human Interface Guidelines":["HIG","#1767d7"]
};
function logo(s) {
  const [label,color,ink] = logos[s.name] || [s.name[0],["#4864ab","#217767","#b64719","#653fc2","#404149"][s.name.length%5]];
  return `<span class="logo" aria-hidden="true" style="background:${color};color:${ink||"white"}">${s.rank ? icon("code"):esc(label)}</span>`;
}
function rating(s) {
  if (s.rank) return `<span class="heat">${icon("star")} ${s.stars.toLocaleString("en-US")}</span>`;
  return `<span class="rating" aria-label="推荐 ${s.priority} 星，满分 3 星" title="推荐 ${s.priority} 星">${icon("star").repeat(s.priority)}<span>${icon("star").repeat(3-s.priority)}</span></span>`;
}
function group(s) {
  return s.rank ? (s.type==="design"?"设计资源":"作品集")+" · #"+s.rank : groupNames[s.category];
}
function tagButtons(tags,limit) {
  return tags.slice(0,limit).map(t => `<button data-tag="${esc(t)}">${esc(t)}</button>`).join("");
}
function card(s) {
  const spot = state.page==="global" && spotlights.get(s.name);
  const description = spot ? spot.title : s.summary;
  const name = s.rank ? s.name.split("/")[1] : s.name;
  const mark = s.status==="historic" ? " · 历史归档":"";
  return `<article class="card">
    <div class="identity">${logo(s)}
      <div><h3><button data-detail="${s.id}" title="${esc(s.name)}">${esc(name)}</button></h3>
      <div class="meta">${esc(group(s)+mark)} ${rating(s)}</div></div>
    </div>
    ${saveButton(s)}
    <div class="copy"><p>${esc(description)}</p>
    <p class="use">${s.rank ? esc(s.name.split("/")[0]+" · "+(s.language || "语言未标明")):esc(spot ? spot.takeaway:s.use)}</p></div>
    <div class="bottom"><div class="tags">${tagButtons(spot ? spot.tags:s.tags,2)}</div>${external(s)}</div>
  </article>`;
}
function inspect(s) {
  track(s.id);
  const spot = spotlights.get(s.name);
  const feature = features.find(f => f.item===s);
  const rows = [["适合谁",s.audience],["怎么用",s.use],["核心价值",s.value]];
  if (spot) rows.push(["观察重点",spot.takeaway],["实现成本",spot.cost]);
  if (s.rank) rows.push(["许可字段",s.license || "未标明"],["热度来源","GitHub · 2026-12-13 快照，Stars 仅供参考"]);
  if (s.url) rows.push(["来源",new URL(s.url).host]);
  detail.innerHTML = `<button class="circle close" aria-label="关闭详情" autofocus>${icon("x")}</button>
    ${feature ? cover(feature):logo(s)}
    <div class="detail-body">
      <div class="meta">${esc(group(s))} ${rating(s)}</div><h2 id="detailTitle">${esc(s.name)}</h2>
      <p>${esc(s.summary)}</p>
      <dl>${rows.map(([key,val])=>`<dt>${key}</dt><dd>${esc(val)}</dd>`).join("")}</dl>
      <div class="tags">${tagButtons([...new Set([...s.tags,...(spot?.tags||[])])])}</div>
      <div class="actions">${saveButton(s)}${external(s,s.rank?"打开 GitHub":"访问网站")}</div>
    </div>`;
  detail.showModal();
  detail.scrollTop = 0;
}

function matches(s) {
  const text = [s.name,s.summary,s.use,s.audience,s.value,s.url,...s.tags,
    groupNames[s.category],categories.find(c => c.id===s.category)?.name,
    s.rank ? "GitHub 开源":"", ...(spotlights.get(s.name)?.tags || [])
  ].join(" ").toLowerCase().normalize("NFKC");
  return state.query.toLowerCase().normalize("NFKC").split(/\s+/).every(term => text.includes(term)) &&
    (!state.tag || s.tags.includes(state.tag) || spotlights.get(s.name)?.tags.includes(state.tag)) &&
    (!$("#priority").value || String(s.priority)===$("#priority").value) &&
    (!$("#status").value || s.status===$("#status").value);
}
function dataset() {
  if (state.page==="opensource") return projects.filter(s => state.group==="all" || s.type===state.group);
  if (state.page==="global") {
    if (state.group==="all") return [...selected, ...newResources];
    if (state.group==="more") return newResources;
    return selected.filter(s => state.group===spotlights.get(s.name).mode);
  }
  const source = {
    explore:state.query || state.tag || state.group==="github" ? library:sites,
    saved:state.saved.map(id=>records.get(id)), recent:state.recent.map(id=>records.get(id)),
    "featured-all":features.map(f=>f.item)
  }[state.page];
  return source.filter(s => state.group==="all" || state.group===s.category);
}
function groups() {
  if (state.page==="opensource") return {all:"全部项目",design:"设计资源",portfolio:"作品集搭建"};
  if (state.page==="global") return globals;
  return Object.fromEntries(Object.entries(groupNames).filter(([id])=>{
    if (state.page==="explore") return id!=="github" || state.query || state.tag;
    const group = state.page==="featured-all" ? features.map(f=>f.item):state[state.page].map(key=>records.get(key));
    return id==="all" || group.some(s=>s.category===id);
  }));
}
function renderChips() {
  $("#chips").innerHTML = Object.entries(groups()).map(([id,label]) =>
    `<button data-group="${id}" aria-pressed="${state.group===id}">${label}</button>`).join("");
}
function render(reset=true) {
  if (reset) state.limit = 12;
  const search = !!(state.query || state.tag);
  $("#featured").hidden = state.page!=="explore" || search;
  $("#viewTitle").textContent = search ? "搜索结果":pages[state.page][2];
  $("#clearSearch").hidden = !input.value;
  $("kbd").hidden = !!input.value;
  $("#clearHistory").hidden = state.page!=="recent" || !state.recent.length;
  $("#filter").classList.toggle("applied", !!($("#priority").value || $("#status").value || $("#sort").value));
  $(".panel").hidden = state.page==="opensource";
  $("#chips").hidden = ["saved","recent"].includes(state.page) && !state[state.page].length;
  if (!(state.group in groups())) state.group="all";
  renderChips();
  const results = dataset().filter(matches);
  if ($("#sort").value==="name") results.sort((a,b)=>a.name.localeCompare(b.name,"zh"));
  if ($("#sort").value==="stars") results.sort((a,b)=>(b.priority||0)-(a.priority||0));
  $("#count").textContent = results.length;
  $("#context").innerHTML = (state.tag ? `<button id="removeTag">${esc(state.tag)} ${icon("x")}</button>`:"")+
    (state.page==="opensource" ? `<span>2026-12-13 快照 · Stars 代表仓库热度。<a href="https://github.com/wulinjun007/design-atlas/tree/main/research" target="_blank" rel="noopener noreferrer">查看收录方法 ↗</a></span>`:
    state.page==="global" && state.group==="all" ? "<span>精选 6 个作品集案例与 16 条全球资源，点击案例查看交互手法与实现成本。</span>":"");
  $("#cards").className = state.view;
  $$("[data-view]").forEach(b => b.setAttribute("aria-pressed",String(b.dataset.view===state.view)));
  $("#cards").innerHTML = results.slice(0,state.limit).map(card).join("");
  if (!results.length) {
    const fresh = ["saved","recent"].includes(state.page) && !state[state.page].length;
    const copy = fresh ? state.page==="saved" ? "点按书签，把想再看的资源留在这里。":"打开详情或访问网站后，可以在这里找到它。":"换个关键词，或清除当前筛选条件。";
    $("#cards").innerHTML = `<div class="empty">${icon(fresh?(state.page==="saved"?"bookmark":"clock"):"search")}<h3>${fresh?(state.page==="saved"?"还没有收藏":"还没有浏览记录"):"未找到匹配的资源"}</h3><p>${copy}</p>${fresh?'<a href="#explore">去探索</a>':'<button id="reset">清除条件</button>'}</div>`;
  }
  $("#load").hidden = results.length<=state.limit;
  updateRail();
  refreshSaves();
}
function panel(open) {
  $("#filters").hidden = !open;
  $("#filter").setAttribute("aria-expanded",String(open));
}
function resetSearch() {
  state.group = "all";
  state.query = state.tag = input.value = "";
  $$("#filters select").forEach(select => select.value = "");
  panel(false);
}
function route() {
  const hash = location.hash.slice(1);
  if (hash==="library" && $("#cards").children.length) return;
  const next = ({collections:"explore",top:"explore",github:"opensource",favorites:"saved"})[hash] || hash;
  state.page = Object.hasOwn(pages,next) ? next:"explore";
  if (detail.open) detail.close();
  resetSearch();
  const [title,sub] = pages[state.page];
  document.title = title+" · Design Atlas";
  $("#headline").textContent = title;
  $("#subtitle").textContent = sub;
  $("#hero").classList.toggle("compact",state.page!=="explore");
  input.placeholder = state.page==="explore" ? "搜索网站、标签、用途或 GitHub 项目":"搜索"+title;
  $$("header a").forEach(a => {
    const current = a.hash === "#"+(state.page==="featured-all"?"explore":state.page);
    if (current && !a.classList.contains("brand")) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  render();
  $("#chips").scrollLeft=0;
  window.scrollTo(0,0);
  if (hash==="collections" || hash==="library") $("#library").scrollIntoView();
}
function tagSearch(tag) {
  if (detail.open) detail.close();
  if (state.page!=="explore") {
    history.pushState(null,"","#explore");
    route();
  }
  resetSearch();
  state.tag = tag;
  render();
  $("#library").focus();
  $("#library").scrollIntoView();
}
function search() {
  state.query = input.value.trim();
  state.tag = "";
  if(!state.query && state.group==="github") state.group="all";
  render();
}
input.addEventListener("input",search);
$(".search").onsubmit = event => {event.preventDefault(); $("#library").focus(); $("#library").scrollIntoView();};
$("#clearSearch").onclick = () => { input.value="";search();input.focus(); };
$("#prev").onclick = () => slide(-1);
$("#next").onclick = () => slide(1);
rail.addEventListener("scroll",updateRail,{passive:true});
window.addEventListener("resize",updateRail);
$("#filter").onclick = () => panel($("#filters").hidden);
$("#filters").onchange = () => render();
$("#filters").onsubmit = event => {event.preventDefault();panel(false);$("#filter").focus();};
$("#filters").onreset = () => requestAnimationFrame(()=>render());
$("#clearHistory").onclick = () => $("#confirmClear").showModal();
$("#confirmClear").onclose = event => {
  if(event.target.returnValue==="ok") {
    state.recent = [];
    save("recent",[]);
    resetSearch();
    render();
    event.target.returnValue = "";
  }
};
detail.onclose = () => {if(state.page==="recent") render(false);};
$("#load").onclick = () => {
  const start = state.limit;
  state.limit+=12;
  render(false);
  $$("#cards [data-detail]")[start]?.focus({preventScroll:true});
};
$("#motion").onclick = () => {state.reduced=!state.reduced; save("reduced",state.reduced); appearance();};
$("#theme").onclick = () => {state.dark=!state.dark;save("theme",state.dark?"dark":"light");appearance();};
$("#top").onclick = () => window.scrollTo({top:0,behavior:prefs.matches || state.reduced ? "instant":"smooth"});
document.addEventListener("click",e=>{
  const b = e.target.closest("a,button,dialog");
  if (!e.target.closest(".panel")) panel(false);
  if (!b) return;
  if (b===detail && e.target===detail) {
    const r = detail.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) detail.close();
    return;
  }
  if (b.matches("header a") && b.hash===location.hash && !e.metaKey && !e.ctrlKey) {e.preventDefault();route();}
  const d = b.dataset;
  if (d.save) {
    const on = !state.saved.includes(d.save);
    state.saved = on ? [d.save,...state.saved]:state.saved.filter(id=>id!==d.save);
    toast(on ? "已加入我的收藏":"已取消收藏");
    save("saved",state.saved);
    if (state.page==="saved") render(false);
    else refreshSaves();
  }
  if (d.visit) {
    track(d.visit);
    if (state.page==="recent") setTimeout(()=>render(false),100);
  }
  if (d.detail) inspect(records.get(d.detail));
  if (d.tag) tagSearch(d.tag);
  if (d.view) {state.view=d.view; save("view",state.view); render(false);}
  if (d.group) {
    state.group=d.group;
    render();
    const active = $('#chips [aria-pressed="true"]');
    active?.focus({preventScroll:true});
    if (active && $("#chips").scrollWidth>$("#chips").clientWidth) active.scrollIntoView({block:"nearest",inline:"nearest"});
  }
  if (b.classList.contains("close")) detail.close();
  if (b.id==="reset" || b.id==="removeTag") {resetSearch();render();}
});
document.addEventListener("keydown",e=>{
  if (e.key==="Escape" && !$("#filters").hidden) {panel(false);$("#filter").focus();}
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase()==="k" && !$("dialog[open]")) {
    e.preventDefault();window.scrollTo(0,0);input.focus();input.select();
  }
});
window.addEventListener("hashchange",route);
window.addEventListener("storage",event=>{
  if (event.key && !["design-atlas-saved","design-atlas-recent"].includes(event.key)) return;
  state.saved=readList("saved");state.recent=readList("recent");
  if (["saved","recent"].includes(state.page)) render(false);
  else refreshSaves();
});
prefs.addEventListener("change",appearance);
rail.innerHTML = features.map(railItem).join("");
if(!/Mac|iPhone|iPad/.test(navigator.platform)) $("kbd").textContent="Ctrl K";
appearance();
route();
