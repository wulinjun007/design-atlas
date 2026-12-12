'use strict';

const fonts = window.ATLAS_FONTS || [];
const research = window.ATLAS_RESEARCH;
const fontById = new Map(fonts.map(font => [font.id, font]));
const previewFonts = fonts.filter(font => font.preview);
const fontOrder = new Intl.Collator('en');
const tags = { zh: '中文标题', en: '英文展示', num: '仪表数字', body: '正文与 UI', world: '全球文字' };
const pageSize = 9;
const presets = {
  zh: { pair: ['notosanssc', 'smiley-sans'], text: '锋芒与秩序', size: 64 },
  en: { pair: ['archivoblack', 'anton'], text: 'SHIFT MODE', size: 66 },
  num: { pair: ['inter', 'orbitron'], text: '128.6 km/h', size: 66 },
  rtl: { pair: ['notosansarabic', 'cairo'], text: 'تصميم واضح · 128.6', size: 48 },
  body: { pair: ['notosanssc', 'sourcesans3'], weights: [400, 400], text: '交互方案\nDesign review 2026', size: 34 },
};
const systemFallback = 'system-ui, sans-serif';
const missing = /^[\p{White_Space}\p{Default_Ignorable_Code_Point}]+$/u;
const grid = document.querySelector('#font-grid');
const filterGroup = document.querySelector('#library-filters');
const search = document.querySelector('#font-search');
const licenseFilter = document.querySelector('#license-filter');
const moreButton = document.querySelector('#more-fonts');
const fontCount = document.querySelector('#font-count');
const sample = document.querySelector('#sample-text');
const size = document.querySelector('#font-size');
const tabular = document.querySelector('#tabular');
const compareHeading = document.querySelector('#compare-title');
const widthProbe = element('span', 'measure-text');
widthProbe.setAttribute('aria-hidden', 'true');
document.body.append(widthProbe);
const library = { filter: 'all', limit: pageSize };

function element(tag, classes, content) {
  const node = document.createElement(tag);
  if (classes) node.className = classes;
  if (content !== undefined) node.textContent = content;
  return node;
}

function link(label, href, classes) {
  const anchor = element('a', classes, label);
  anchor.href = href;
  if (href.startsWith('https://')) {
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
  }
  return anchor;
}

function action(label, handler, classes = 'text-link') {
  const button = element('button', classes, label);
  button.type = 'button';
  button.addEventListener('click', handler);
  return button;
}

function fontFamily(font) {
  const chinese = font.lang === 'zh-Hans' && font.id !== 'notosanssc';
  const fallback = chinese ? "'Atlas Preview notosanssc', " + systemFallback : systemFallback;
  return "'Atlas Preview " + font.id + "', " + fallback;
}

function styleSample(node, font, weight) {
  node.style.fontFamily = fontFamily(font);
  node.style.fontWeight = weight;
  node.lang = font.lang;
}

function fontCard(font) {
  const article = element('article', 'font-card');
  article.dataset.tag = font.tags[0];
  const heading = element('div', 'font-identity');
  const names = element('div');
  names.append(element('h3', '', font.name));
  if (font.cn) names.append(element('p', '', font.cn));
  const chip = link(font.license, font.licenseUrl, font.preview ? 'license-chip' : 'license-chip other');
  chip.setAttribute('aria-label', font.name + ' · ' + font.license + ' 许可原文');
  heading.append(names, chip);
  const glyphs = element('p', font.preview ? 'card-sample' : 'card-sample neutral', font.sample || '在官方页面查看字样');
  glyphs.dir = 'auto';
  if (font.preview) styleSample(glyphs, font, font.pick);
  const links = element('div', 'card-links');
  if (font.preview) {
    const button = action('试排 ↗', () => tryFont(font.id));
    button.setAttribute('aria-label', '试排 ' + font.name);
    links.append(button);
  }
  links.append(link(font.preview ? '官方下载 ↗' : '官方字样与下载 ↗', font.download));
  if (font.source !== font.download) links.append(link('项目 ↗', font.source));
  article.append(heading, glyphs, element('p', 'font-note', font.note), links);
  return article;
}

function renderLibrary(append = false) {
  const terms = search.value.normalize('NFKC').trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = fonts.filter(font => {
    const filterMatch = library.filter === 'all' || font.tags.includes(library.filter);
    const licenseMatch = licenseFilter.value === 'all' || font.license === licenseFilter.value;
    const haystack = [font.name, font.cn, font.note, font.license, ...font.tags.map(tag => tags[tag])].join(' ').toLowerCase();
    return filterMatch && licenseMatch && terms.every(term => haystack.includes(term));
  });
  if (!append) grid.replaceChildren();
  if (!filtered.length) {
    const empty = element('div', 'empty-state');
    empty.append(element('p', '', '没有匹配的字体。'), action('清除筛选', resetLibrary, 'button secondary'));
    grid.append(empty);
  }
  const start = append ? grid.children.length : 0;
  grid.append(...filtered.slice(start, library.limit).map(fontCard));
  moreButton.hidden = library.limit >= filtered.length;
  fontCount.textContent = filtered.length + ' 款字体 · 已显示 ' + Math.min(library.limit, filtered.length) + ' 款';
}

function setFilter(filter) {
  library.filter = filter;
  library.limit = pageSize;
  for (const button of filterGroup.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  renderLibrary();
}

function resetLibrary() {
  search.value = '';
  licenseFilter.value = 'all';
  setFilter('all');
  search.focus();
}

function weightOptions(font) {
  const [min, max] = font.weights;
  const standard = [100, 200, 300, 400, 500, 600, 700, 800, 900];
  return [...new Set([min, ...standard.filter(weight => weight > min && weight < max), font.pick, max])].sort((a,b) => a - b);
}

function createSide(name) {
  const wrapper = document.querySelector('[data-side="' + name + '"]');
  const side = {
    picker: wrapper.querySelector('#font-' + name),
    weight: wrapper.querySelector('#weight-' + name),
    specimen: wrapper.querySelector('.compare-specimen p'),
    coverage: wrapper.querySelector('.coverage-state'),
    measure: wrapper.querySelector('.measure-state'),
    links: wrapper.querySelector('.compare-links'),
    revision: 0,
  };
  const available = [...previewFonts].sort((a, b) => fontOrder.compare(a.name, b.name));
  side.picker.append(...available.map(font => new Option(font.name, font.id)));
  side.picker.addEventListener('change', () => selectFont(side, side.picker.value));
  side.weight.addEventListener('change', () => renderSide(side));
  return side;
}

const sides = [createSide('a'), createSide('b')];

function selectFont(side, id, weight) {
  const font = fontById.get(id);
  if (!font?.preview) return;
  side.picker.value = id;
  side.weight.replaceChildren(...weightOptions(font).map(value => new Option(String(value), String(value))));
  side.weight.value = String(weight || font.pick);
  side.weight.disabled = font.weights[0] === font.weights[1];
  const copy = action('复制 Figma 字体名', async () => {
    try {
      await navigator.clipboard.writeText(font.name);
      copy.textContent = '已复制 ' + font.name;
    } catch {
      copy.textContent = '字体名 · ' + font.name;
    }
  });
  side.links.replaceChildren(copy, link('官方下载 ↗', font.download), link('许可 ↗', font.licenseUrl));
  renderSide(side);
}

function covers(font, point) {
  let low = 0;
  let high = font.coverage.length - 1;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const [start, end] = font.coverage[middle];
    if (point < start) high = middle - 1;
    else if (point > end) low = middle + 1;
    else return true;
  }
  return false;
}

function width(text) {
  widthProbe.textContent = text;
  return widthProbe.getBoundingClientRect().width;
}

async function renderSide(side) {
  const font = fontById.get(side.picker.value);
  if (!font) return;
  const revision = ++side.revision;
  const matchedWeight = Number(side.weight.value);
  const text = sample.value;
  styleSample(side.specimen, font, matchedWeight);
  side.specimen.style.setProperty('--sample-size', size.value + 'px');
  side.specimen.style.fontVariantNumeric = tabular.checked ? 'tabular-nums' : 'normal';
  side.specimen.textContent = text || '输入文案开始试排';
  const fallback = [...new Set([...text].filter(char => !missing.test(char) && !covers(font, char.codePointAt(0))))];
  side.coverage.toggleAttribute('data-warning', !!fallback.length);
  if (!text) side.coverage.textContent = '输入文案后检查字形';
  else if (!fallback.length) side.coverage.textContent = '网页字样覆盖本段文字';
  else {
    const chars = fallback.slice(0, 10).join(' ');
    side.coverage.textContent = '网页字样缺 ' + fallback.length + ' 个字符 · 使用后备字体（' + chars + (fallback.length > 10 ? ' …' : '') + '）';
  }
  if (!font.nativeDigits) {
    side.measure.textContent = '该字体的网页字样缺少部分 0–9 字形';
    return;
  }
  side.measure.textContent = '正在测量数字宽度…';
  try {
    const faces = await document.fonts.load(matchedWeight + ' 72px "Atlas Preview ' + font.id + '"', '0123456789');
    if (side.revision !== revision) return;
    if (!faces.length) throw new Error('font unavailable');
    styleSample(widthProbe, font, matchedWeight);
    widthProbe.style.fontVariantNumeric = tabular.checked ? 'tabular-nums' : 'normal';
    const widths = Array.from('0123456789', width);
    const same = Math.max(...widths) - Math.min(...widths) <= 0.06;
    const test = [width('111.11'), width('888.88')].map(value => value.toFixed(1)).join(' / ');
    const feature = font.tnum ? ' · 支持 tnum' : '';
    side.measure.textContent = '0–9 ' + (same ? '等宽' : '宽度不同') + feature + ' · 111.11 / 888.88 = ' + test + ' px（72 px 实测）';
  } catch {
    if (side.revision === revision) side.measure.textContent = '网页字样暂时无法加载，宽度未测出';
  }
}

function refresh() {
  document.querySelector('#size-value').textContent = size.value + ' px';
  document.querySelector('#sample-count').textContent = sample.value.length + '/120';
  for (const side of sides) renderSide(side);
}

function jumpToCompare() {
  const lab = document.querySelector('#compare');
  if (location.hash !== '#compare') history.replaceState(null, '', '#compare');
  lab.scrollIntoView({ block: 'start' });
  compareHeading.focus({ preventScroll: true });
}

function applyPreset(key) {
  const preset = presets[key];
  if (!preset) return;
  sample.value = preset.text;
  size.value = preset.size;
  tabular.checked = false;
  preset.pair.forEach((id, index) => selectFont(sides[index], id, preset.weights?.[index]));
  refresh();
}

function tryFont(id) {
  const font = fontById.get(id);
  if (!font?.preview) return;
  const matches = { 'zh-Hans': ['notosanssc', 'smiley-sans'], ar: ['notosansarabic', 'cairo'], ja: ['notosansjp', 'delagothicone'], ko: ['notosanskr', 'blackhansans'] };
  const pair = matches[font.lang] || ['inter', 'orbitron'];
  selectFont(sides[0], id);
  selectFont(sides[1], pair.find(choice => choice !== id));
  sample.value = font.sample;
  refresh();
  jumpToCompare();
}

function renderResearch() {
  if (!research) return;
  const world = research.world.map(item => {
    const card = element('article', 'world-card');
    const font = fontById.get(item[1]);
    card.append(element('h3', '', item[0]));
    if (font?.preview) {
      const glyphs = element('p', 'world-sample', font.sample);
      glyphs.dir = 'auto';
      styleSample(glyphs, font, font.pick);
      card.append(glyphs);
    }
    const links = element('div', 'world-links');
    if (font?.preview) links.append(action('试排 ↗', () => tryFont(font.id)));
    links.append(link(item[3], item[4]));
    card.append(element('p', '', item[2]), links);
    return card;
  });
  document.querySelector('#world-grid').append(...world);
  document.querySelector('#reference-grid').append(...research.references.map(([name, note, href]) => {
    const item = element('article', 'reference-item');
    item.append(link(name + ' ↗', href), element('p', '', note));
    return item;
  }));
  document.querySelector('#project-highlights').append(...research.highlights.map(([name, note, href]) => {
    const card = element('article', 'project-card');
    card.append(element('h3', '', name), element('p', '', note), link('GitHub 项目 ↗', href, 'text-link'));
    return card;
  }));
  const method = document.querySelector('#ranking-method');
  method.append('检索 GitHub 的 font 主题仓库，排除归档和 Fork，要求 Star 大于 100。快照共 ' + research.total + ' 个匹配，以下为 Star 降序第 1–20 项。结果含图标库、资料集与工具，Star 用于排序。', link(' 打开原查询 ↗', research.query));
  const number = new Intl.NumberFormat('en-US');
  document.querySelector('#ranking-rows').append(...research.ranking.map(([name, stars, label], index) => {
    const row = element('tr');
    const proj = element('td');
    proj.append(link(name, 'https://github.com/' + name));
    row.append(element('td', '', String(index + 1)), proj, element('td', '', number.format(stars)), element('td', '', label));
    return row;
  }));
}

filterGroup.addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (button) setFilter(button.dataset.filter);
});
for (const input of [search, licenseFilter]) {
  input.addEventListener('input', () => {
    library.limit = pageSize;
    renderLibrary();
  });
}
moreButton.addEventListener('click', () => {
  const previousCount = grid.children.length;
  library.limit += pageSize;
  renderLibrary(true);
  const next = grid.children[previousCount]?.querySelector('a');
  next?.focus();
});
for (const input of [sample, size, tabular]) input.addEventListener('input', refresh);
for (const button of document.querySelectorAll('[data-preset]')) {
  button.addEventListener('click', () => {
    applyPreset(button.dataset.preset);
    if (!button.closest('.lab-controls')) jumpToCompare();
  });
}
renderLibrary();
applyPreset('zh');
renderResearch();
if (location.hash === '#ranking') document.querySelector('#ranking').open = true;
