import { cases, repositories } from './data.js';

const $ = (selector) => document.querySelector(selector);
const grid = $('#case-grid');
const repoGrid = $('#repo-grid');
const search = $('#case-search');
const empty = $('#empty-state');
const resultCount = $('#result-count');
const dialog = $('#case-dialog');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
let currentFilter = 'all';
let returnFocus = null;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function renderCases(animate = false) {
  const query = search.value.trim().toLocaleLowerCase();
  const visible = cases.filter((item) => {
    if (currentFilter !== 'all' && item.category !== currentFilter) return false;
    const haystack = [item.name, item.maker, item.categoryLabel, item.concept, item.mechanism, item.takeaway]
      .join(' ').toLocaleLowerCase();
    return haystack.includes(query);
  });

  grid.innerHTML = visible.map((item) => `
    <article class="case-card${animate ? ' case-card-enter' : ''}">
      <div class="case-image">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" width="1440" height="900" loading="lazy" />
        <span class="case-image-status">${escapeHtml(item.capture)}</span>
      </div>
      <div class="case-body">
        <div class="case-meta"><span>${escapeHtml(item.categoryLabel)}</span><span>${escapeHtml(item.relation)}</span></div>
        <h3>${escapeHtml(item.name)}</h3>
        <p>${escapeHtml(item.concept)}</p>
        <div class="case-links">
          <button type="button" data-case-id="${escapeHtml(item.id)}" aria-label="拆解 ${escapeHtml(item.name)} 的设计思路">拆解思路 ↗</button>
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="在新标签页打开 ${escapeHtml(item.name)} 原站">查看原站 ↗</a>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.case-image img').forEach((image) => {
    image.addEventListener('error', () => {
      image.replaceWith(Object.assign(document.createElement('div'), {
        className: 'image-fallback',
        textContent: '截图暂时无法加载，请访问原站。'
      }));
    }, { once: true });
  });

  empty.hidden = visible.length > 0;
  resultCount.textContent = `显示 ${visible.length} / ${cases.length} 个案例`;
}

function renderRepositories() {
  repoGrid.innerHTML = repositories.map((item, index) => `
    <article class="repo-item">
      <span class="repo-icon" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <div>
        <div class="repo-head"><h3>${escapeHtml(item.name)}</h3><span>${escapeHtml(item.category)}</span></div>
        <p class="repo-owner">${escapeHtml(item.owner)}</p>
        ${item.image ? `<a class="repo-preview" href="${escapeHtml(item.live)}" target="_blank" rel="noopener noreferrer" aria-label="查看 ${escapeHtml(item.name)} 在线网站"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} 官网首页实拍截图" width="1440" height="900" loading="lazy" /><span class="repo-image-status">${escapeHtml(item.capture)}</span></a>` : '<div class="repo-preview repo-preview-empty" role="note"><span>未采集首页实拍图</span><small>本项仅作代码参照</small></div>'}
        <p>${escapeHtml(item.description)}</p>
        <span class="repo-license">${escapeHtml(item.license)}</span>
        <div class="repo-actions">
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">GitHub 仓库 ↗</a>
          <a href="${escapeHtml(item.live)}" target="_blank" rel="noopener noreferrer">在线网站 ↗</a>
        </div>
      </div>
    </article>
  `).join('');
}

function openCase(item, trigger) {
  if (!item) return;
  returnFocus = trigger;
  $('#dialog-image').src = item.image;
  $('#dialog-image').alt = item.alt;
  $('#dialog-image-fallback').hidden = true;
  $('#dialog-image').hidden = false;
  $('#dialog-category').textContent = `${item.categoryLabel}  /  ${item.relation}`;
  $('#dialog-title').textContent = item.name;
  $('#dialog-maker').textContent = item.maker;
  $('#dialog-concept').textContent = item.concept;
  $('#dialog-mechanism').textContent = item.mechanism;
  $('#dialog-takeaway').textContent = item.takeaway;
  $('#dialog-boundary').textContent = item.boundary;
  $('#dialog-visit').href = item.url;
  $('#dialog-source').href = item.source;
  $('#dialog-source').textContent = `${item.sourceLabel} ↗`;
  $('#dialog-capture').textContent = `画面记录：${item.capture}`;
  dialog.showModal();
  $('#dialog-close').focus();
}

$('#dialog-image').addEventListener('error', () => {
  $('#dialog-image').hidden = true;
  $('#dialog-image-fallback').hidden = false;
});

filterButtons.forEach((button) => button.addEventListener('click', () => {
  currentFilter = button.dataset.filter;
  filterButtons.forEach((item) => {
    const active = item === button;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  renderCases(true);
}));

search.addEventListener('input', () => renderCases());
$('#reset-filters').addEventListener('click', () => {
  search.value = '';
  filterButtons[0].click();
  search.focus();
});

grid.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-case-id]');
  if (!trigger) return;
  openCase(cases.find((item) => item.id === trigger.dataset.caseId), trigger);
});

$('#dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => returnFocus?.focus());

$('#site-stat').textContent = String(cases.length);
$('#repo-stat').textContent = String(repositories.length);
renderCases();
renderRepositories();
