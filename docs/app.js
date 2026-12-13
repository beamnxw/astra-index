'use strict';

const { categories, entries, featured, collections, aliases, github } = CATALOG;
const resolveId = id => Object.hasOwn(aliases, id) ? aliases[id] : id;
const items = new Map(entries.map(entry => [entry.id, entry]));
const tags = new Set(entries.flatMap(entry => entry.tags));
const byId = id => document.getElementById(id);
const search = byId('search');
const results = byId('results');
const dialog = byId('detail');
const detailBody = byId('detail-body');
const toast = byId('toast');
const select = byId('sort');
const navSymbols = { all: 'grid', engineering: 'terminal', solo: 'rocket', teams: 'group', builds: 'layers', games: 'game', motion: 'cube', prompts: 'quote', design: 'pen', official: 'book', saved: 'bookmark' };
const headings = { all: 'All resources', ...categories, saved: 'Saved' };
const notes = {
  engineering: 'Code walkthroughs, developer tools, benchmarks, and simulations.',
  solo: 'Founder journals, launch guides, and lessons from independent businesses.',
  teams: 'How agents divide work, hand off tasks, and review results together.',
  builds: 'Apps, websites, interactive demos, and product experiments.',
  games: 'Playable games, prototypes, and studies of game mechanics.',
  motion: 'Short films, 3D scenes, animation techniques, and video edits.',
  prompts: 'Copy a brief or follow the creator’s link for the original instructions.',
  design: 'UI references, type, icons, animation tools, and design libraries.',
  official: 'Documentation, releases, and developer tools published by OpenAI.',
};
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const PAGE_SIZE = 24;
const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver(changes => {
  for (const change of changes) {
    if (!change.isIntersecting) continue;
    if (!reducedMotion.matches) change.target.classList.add('arrived');
    revealObserver.unobserve(change.target);
  }
}, { threshold: .08 }) : null;
let detailId = null;
let detailTrigger = null;
let toastTimer;

function readPreference(key, fallback) {
  try { return JSON.parse(localStorage.getItem(`astra-index:${key}`)) ?? fallback; }
  catch { return fallback; }
}

function writePreference(key, value) {
  try { localStorage.setItem(`astra-index:${key}`, JSON.stringify(value)); }
  catch { /* The current session remains usable when storage is disabled. */ }
}

const storedSaved = readPreference('saved', []);
const saved = new Set(Array.isArray(storedSaved) ? storedSaved.map(resolveId).filter(id => items.has(id)) : []);
let view = readPreference('view', 'grid') === 'list' ? 'list' : 'grid';
let theme = readPreference('mono-theme', 'dark');
const deckLayouts = ['Stack', 'Fan', 'Orbit'];
const featuredItems = featured.map(id => items.get(id)).filter(Boolean);
let deckPosition = 0;
let state = readLocation();
let visibleCount = PAGE_SIZE;
const initialDetail = resolveId(new URL(location.href).searchParams.get('item'));

function readLocation() {
  const params = new URL(location.href).searchParams;
  const section = params.get('section');
  const tag = params.get('tag');
  const collection = collections.find(group => group.id === params.get('collection'));
  return {
    section: !collection && Object.hasOwn(headings, section) ? section : 'all',
    tag: tags.has(tag) ? tag : '',
    collection: collection?.id ?? '',
    query: params.get('q') ?? '',
    sort: params.get('sort') === 'recent' ? 'recent' : 'recommended',
    media: params.get('media') === '1',
    videos: params.get('media') === 'video',
  };
}

function writeLocation(push = false) {
  const url = new URL(location.href);
  const params = {
    section: state.section === 'all' ? '' : state.section,
    tag: state.tag, collection: state.collection, q: state.query.trim(),
    sort: state.sort === 'recent' ? 'recent' : '', media: state.videos ? 'video' : state.media ? '1' : '', item: detailId,
  };
  for (const [key, value] of Object.entries(params)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.href === location.href) return;
  if (push) history.pushState({ fromLibrary: Boolean(detailId) }, '', url);
  else history.replaceState({ fromLibrary: Boolean(detailId && history.state?.fromLibrary) }, '', url);
}

function escapeHtml(value = '') {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, character => entities[character]);
}

function icon(name) {
  return `<svg class="icon" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><use href="assets/icons.svg?v=2#${name}"></use></svg>`;
}

function label(entry) { return categories[entry.categories[0]]; }

function isYouTube(value) { return /^[\w-]{11}$/.test(value ?? ''); }

function hasVideo(entry) { return Boolean(entry.previewVideo || entry.video); }

function durationLabel(id) {
  const seconds = DURATIONS[id];
  return seconds ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` : '';
}

function hasMedia(entry) { return Boolean(entry.image || entry.poster || entry.previewVideo || entry.video); }

function art(entry, className = '') {
  const youtube = isYouTube(entry.video) ? `https://i.ytimg.com/vi/${entry.video}/mqdefault.jpg` : '';
  const picture = entry.image || entry.poster || youtube;
  const category = entry.categories[0];
  const source = new URL(entry.source).hostname.replace(/^www\./, '');
  return `<span class="resource-art ${className}" aria-hidden="true">
    <span class="source-cover" data-kind="${category}">
      <span class="cover-symbol">${icon(navSymbols[category])}${entry.siteIcon ? `<img class="site-icon" src="${escapeHtml(entry.siteIcon)}" loading="lazy" referrerpolicy="no-referrer" alt="">` : ''}</span>
      <span class="cover-type">${escapeHtml(source)}</span>
      <span class="cover-title">${escapeHtml(entry.title)}</span>
    </span>
    ${picture ? `<img class="resource-image" src="${escapeHtml(picture)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="">` : ''}
  </span>`;
}

function searchText(text) {
  return text.toLocaleLowerCase('en').normalize('NFKD').replace(/\p{M}/gu, '').replace(/[‐‑‒–—]/g, '-');
}

function outLink(href, text, className = 'text-link') {
  return `<a class="${className}" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text)} <span aria-hidden="true">↗</span></a>`;
}

function mediaLabel(entry) {
  return entry.demoLabel || (entry.categories.includes('games') ? 'Play game' : 'Open demo');
}

function saveButton(entry, inDetail = false) {
  const active = saved.has(entry.id);
  const caption = active ? 'Remove bookmark' : 'Save resource';
  const className = inDetail ? 'button detail-save' : 'icon-button card-save';
  return `<button type="button" class="${className}" data-save="${entry.id}" aria-label="${caption}" title="${caption}" aria-pressed="${active}">${icon('bookmark')}${inDetail ? escapeHtml(caption) : ''}</button>`;
}

function renderNavigation() {
  byId('navigation').innerHTML = Object.entries(headings).map(([key, title]) => {
    const count = key === 'saved' ? saved.size : key === 'all' ? entries.length : entries.filter(entry => entry.categories.includes(key)).length;
    return `<button type="button" class="nav-button${key === 'saved' ? ' saved-nav' : ''}" data-section="${key}" aria-current="${state.section === key && !state.collection}">${icon(navSymbols[key])}<span>${title}</span><span class="nav-count" aria-hidden="true">${count}</span></button>`;
  }).join('');
}

function renderDiscovery() {
  byId('featured').innerHTML = `<div class="section-head"><h2 id="featured-title">Featured</h2>
    <div class="deck-layouts" role="group" aria-label="Featured layout">${deckLayouts.map((layout, index) => `<button type="button" data-deck-layout="${layout.toLowerCase()}" aria-pressed="${index === 0}">${layout}</button>`).join('')}</div></div>
    <div id="deck" class="deck" data-layout="stack" tabindex="0" aria-label="Featured resources. Use the left and right arrow keys to browse.">
      ${featuredItems.map((entry, index) => `<article class="hero-card deck-slide">
        ${entry.revealImages?.length > 1 ? `<img class="hero-image" src="${escapeHtml(entry.image)}" alt="" fetchpriority="high" decoding="async"><div class="hero-reveal" aria-hidden="true"></div>` : art(entry)}
        <div class="hero-overlay" aria-hidden="true"></div>
        <button class="deck-select" type="button" data-deck-select="${index}" aria-label="Focus ${escapeHtml(entry.title)}"></button>
        <div class="hero-content"><span class="hero-label">${escapeHtml(label(entry))}</span><h3>${escapeHtml(entry.title)}</h3>
        <div class="card-actions"><button type="button" class="button" data-open="${entry.id}">Explore <span aria-hidden="true">↗</span></button>
        ${entry.revealImages?.length > 1 ? `<button type="button" class="button hero-secondary reveal-button" data-reveal="${entry.id}">${icon('play')} Reveal frame</button>` : ''}</div></div>
      </article>`).join('')}
    </div><div class="deck-controls"><button type="button" class="icon-button" data-deck-step="-1" aria-label="Previous featured resource">${icon('left')}</button><span id="deck-count" aria-live="polite"></span><button type="button" class="icon-button" data-deck-step="1" aria-label="Next featured resource">${icon('right')}</button></div>`;
  setDeckPosition(0);
  const deck = byId('deck');
  let start;
  let swiped = false;
  deck.addEventListener('pointerdown', event => {
    start = event.pointerType === 'touch' ? [event.clientX, event.clientY] : null;
    swiped = false;
  });
  deck.addEventListener('pointercancel', () => { start = null; });
  deck.addEventListener('pointerup', event => {
    if (!start) return;
    const [x, y] = start;
    start = null;
    const distance = event.clientX - x;
    if (Math.abs(distance) < 38 || Math.abs(distance) < Math.abs(event.clientY - y)) return;
    swiped = true;
    setDeckPosition(deckPosition + (distance < 0 ? 1 : -1));
  });
  deck.addEventListener('click', event => {
    if (!swiped) return;
    swiped = false;
    event.stopPropagation();
    event.preventDefault();
  }, true);
  deck.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    if (event.target !== deck) deck.focus({ preventScroll: true });
    setDeckPosition(deckPosition + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  byId('collections').innerHTML = collections.map(collection => `<button type="button" class="collection" data-collection="${collection.id}">${art(items.get(collection.cover ?? collection.ids[0]), 'collection-art')}<span class="collection-icon">${icon(collection.icon)}</span><span>${escapeHtml(collection.title)}</span><span class="collection-arrow" aria-hidden="true">↗</span></button>`).join('');
}

function setDeckPosition(position) {
  const size = featuredItems.length;
  const half = Math.floor(size / 2);
  deckPosition = (position + size) % size;
  for (const [index, slide] of Array.from(byId('deck').children).entries()) {
    const step = ((index - deckPosition + half + size) % size) - half;
    const angle = step * 2 * Math.PI / size;
    slide.style.setProperty('--step', step);
    slide.style.setProperty('--distance', Math.abs(step));
    slide.style.setProperty('--orbit-x', Math.sin(angle).toFixed(4));
    slide.style.setProperty('--orbit-depth', (1 - Math.cos(angle)).toFixed(4));
    slide.dataset.active = String(step === 0);
    slide.querySelector('.hero-content').inert = step !== 0;
    const pick = slide.querySelector('.deck-select');
    pick.hidden = step === 0;
    pick.tabIndex = Math.abs(step) === 1 ? 0 : -1;
  }
  byId('deck-count').innerHTML = `${deckPosition + 1} / ${size}<span class="visually-hidden"> — ${escapeHtml(featuredItems[deckPosition].title)}</span>`;
}

let webGLCheck;
function supportsWebGL() {
  if (!webGLCheck) webGLCheck = new Promise(resolve => {
    if (typeof Worker !== 'function' || typeof OffscreenCanvas !== 'function') { resolve(false); return; }
    let probe;
    try { probe = new Worker('./assets/webgl-check.js?v=2'); }
    catch { resolve(false); return; }
    function finish(supported) {
      clearTimeout(timeout);
      probe.terminate();
      resolve(supported);
    }
    const timeout = setTimeout(() => finish(false), 1200);
    probe.addEventListener('message', event => finish(event.data === true), { once: true });
    probe.addEventListener('error', event => { event.preventDefault(); finish(false); }, { once: true });
  });
  return webGLCheck;
}

function revealWithCanvas(host, picture, finish) {
  const output = document.createElement('canvas');
  const details = document.createElement('canvas');
  const mosaic = document.createElement('canvas');
  const display = output.getContext('2d');
  const full = details.getContext('2d');
  const pixels = mosaic.getContext('2d');
  if (!display || !full || !pixels) return null;

  const aspect = host.clientWidth / Math.max(1, host.clientHeight);
  output.width = details.width = Math.min(680, Math.max(1, host.clientWidth));
  output.height = details.height = Math.max(1, Math.round(output.width / aspect));
  const width = details.width;
  const height = details.height;
  const scale = Math.max(width / picture.naturalWidth, height / picture.naturalHeight);
  const imageWidth = picture.naturalWidth * scale;
  const imageHeight = picture.naturalHeight * scale;
  full.drawImage(picture, (width - imageWidth) * .5, (height - imageHeight) * .54, imageWidth, imageHeight);
  const columns = mosaic.width = 30;
  const rows = mosaic.height = Math.max(1, Math.round(columns / aspect));
  pixels.drawImage(details, 0, 0, columns, rows);
  const cells = Array.from({ length: columns * rows }, (_, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const x = Math.floor(column * width / columns);
    const y = Math.floor(row * height / rows);
    return {
      x, y, w: Math.floor((column + 1) * width / columns) - x,
      h: Math.floor((row + 1) * height / rows) - y,
      at: ((Math.imul(index + 1, 2654435761) >>> 0) / 4294967296) * .8 + column / columns * .18,
    };
  });

  host.append(output);
  host.classList.add('is-active');
  const started = performance.now();
  let frame;
  function paint(time) {
    const progress = Math.min(1, (time - started) / 620);
    display.imageSmoothingEnabled = false;
    display.drawImage(mosaic, 0, 0, width, height);
    for (const cell of cells) {
      if (cell.at > progress || !cell.w || !cell.h) continue;
      display.drawImage(details, cell.x, cell.y, cell.w, cell.h, cell.x, cell.y, cell.w, cell.h);
    }
    if (progress === 1) finish();
    else frame = requestAnimationFrame(paint);
  }
  frame = requestAnimationFrame(paint);
  return () => { cancelAnimationFrame(frame); output.remove(); };
}

async function revealFrame(button, entry) {
  if (button.getAttribute('aria-disabled') === 'true') return;
  const hero = button.closest('.hero-card');
  const still = hero.querySelector('.hero-image');
  const host = hero.querySelector('.hero-reveal');
  const frames = entry.revealImages.map(path => new URL(path, document.baseURI).href);
  const next = frames[(frames.indexOf(still.src) + 1) % frames.length];
  const ready = new Image();
  ready.src = next;
  button.setAttribute('aria-disabled', 'true');
  button.setAttribute('aria-busy', 'true');
  let dispose;
  let deadline;
  let complete = false;

  function finish() {
    if (complete) return;
    complete = true;
    clearTimeout(deadline);
    still.src = next;
    host.classList.remove('is-active');
    function reset() {
      dispose?.();
      button.removeAttribute('aria-disabled');
      button.removeAttribute('aria-busy');
    }
    if (dispose) window.setTimeout(reset, 245);
    else reset();
  }

  try { await ready.decode(); }
  catch {
    button.removeAttribute('aria-disabled');
    button.removeAttribute('aria-busy');
    flash('This frame could not be loaded');
    return;
  }
  if (reducedMotion.matches) { finish(); return; }
  if (!await supportsWebGL()) {
    if (host.clientWidth && host.clientHeight) dispose = revealWithCanvas(host, ready, finish);
    if (dispose) deadline = setTimeout(finish, 1400);
    else finish();
    return;
  }

  try {
    deadline = setTimeout(finish, 8000);
    const { mountImageReveal } = await import('./assets/image-reveal.js?v=3');
    if (complete) return;
    host.classList.add('is-active');
    dispose = mountImageReveal(host, next, { onVisible: finish, onError: finish });
  } catch { finish(); }
}

function renderCard(entry) {
  const playable = hasVideo(entry);
  const mediaIndicator = playable ? `<span class="media-kind" aria-hidden="true">${icon('play')}${durationLabel(entry.id)}</span>` : '';
  const media = `<button type="button" class="card-media" data-${playable ? 'play' : 'open'}="${entry.id}" aria-label="${playable ? 'Play' : 'Preview'} ${escapeHtml(entry.title)}">${art(entry)}${mediaIndicator}</button>`;
  const action = entry.demo ? outLink(entry.demo, mediaLabel(entry)) : entry.prompt ? `<button class="text-link" type="button" data-prompt="${entry.id}">Copy for Codex <span aria-hidden="true">↗</span></button>` : outLink(entry.code ?? entry.source, entry.externalLabel ?? (entry.code ? 'Source code' : 'Original source'));
  return `<article class="card"${hasMedia(entry) ? '' : ' data-source-only'}>${media}${saveButton(entry)}<div class="card-content"><div class="card-meta"><span class="badge">${escapeHtml(label(entry))}</span><span class="card-author">${escapeHtml(entry.author)}</span></div>
    <h3><button type="button" data-open="${entry.id}">${escapeHtml(entry.title)}</button></h3><p>${escapeHtml(entry.summary)}</p><div class="card-actions">${action}</div></div></article>`;
}

function matchingEntries() {
  const group = collections.find(collection => collection.id === state.collection);
  const parts = searchText(state.query).trim().split(/\s+/).filter(Boolean);
  const found = entries.filter(entry => {
    const sectionMatches = state.section === 'all' || (state.section === 'saved' ? saved.has(entry.id) : entry.categories.includes(state.section));
    if (!sectionMatches || (state.videos && !hasVideo(entry)) || (state.media && !hasMedia(entry))) return false;
    if ((group && !group.ids.includes(entry.id)) || (state.tag && !entry.tags.includes(state.tag))) return false;
    if (!parts.length) return true;
    const content = searchText([entry.title, entry.author, label(entry), entry.summary, entry.prompt, new URL(entry.source).hostname, ...entry.tags].join(' '));
    return parts.every(part => content.includes(part));
  });
  if (state.sort === 'recent') found.sort((first, second) => second.added.localeCompare(first.added));
  else if (group) found.sort((a, b) => group.ids.indexOf(a.id) - group.ids.indexOf(b.id));
  return found;
}

function renderResults(appendingFrom = 0) {
  const found = matchingEntries();
  const group = collections.find(collection => collection.id === state.collection);
  const activeFilter = byId('active-filter');
  byId('catalog-title').textContent = group?.title ?? headings[state.section];
  const note = byId('section-note');
  note.textContent = notes[state.section] ?? '';
  note.hidden = !note.textContent || Boolean(group);
  byId('result-count').textContent = found.length;
  byId('discovery').hidden = state.section !== 'all' || Boolean(state.query.trim() || state.tag || state.media || state.videos || group);
  search.placeholder = group ? 'Search this collection' : state.section === 'all' ? 'Search the library' : 'Search ' + headings[state.section];
  byId('with-media').setAttribute('aria-pressed', String(state.media));
  byId('videos').setAttribute('aria-pressed', String(state.videos));
  activeFilter.hidden = !state.tag && !group;
  activeFilter.innerHTML = (group ? '<button type="button" class="tag" data-reset>← All resources</button>' : '') +
    (state.tag ? `<button type="button" class="tag" data-clear-tag aria-label="Clear filter ${escapeHtml(state.tag)}">${escapeHtml(state.tag)} ×</button>` : '');
  results.dataset.view = view;
  byId('grid-view').setAttribute('aria-pressed', String(view === 'grid'));
  byId('list-view').setAttribute('aria-pressed', String(view === 'list'));
  if (!appendingFrom) revealObserver?.disconnect();
  if (found.length) {
    const markup = found.slice(appendingFrom, visibleCount).map(renderCard).join('');
    if (appendingFrom) results.insertAdjacentHTML('beforeend', markup);
    else results.innerHTML = markup;
    if (!state.query.trim() && !reducedMotion.matches) Array.from(results.children).slice(appendingFrom).forEach(card => revealObserver?.observe(card));
  } else {
    const noSaved = state.section === 'saved' && !saved.size;
    results.innerHTML = `<div class="empty"><h3>${noSaved ? 'Nothing saved yet' : 'No matches'}</h3><p>${noSaved ? 'Use the bookmark button on any resource to save it here.' : 'Try a different search or clear your filters.'}</p>
      ${!noSaved ? '<button type="button" class="button" data-clear>Clear filters</button>' : ''}
      ${state.query.trim() && (group || state.section !== 'all') ? '<button type="button" class="button" data-global>Search all resources</button>' : ''}
      <button type="button" class="button" data-reset>All resources</button></div>`;
  }
  const shown = Math.min(visibleCount, found.length);
  byId('pagination').hidden = shown === found.length;
  byId('page-count').textContent = `Showing ${shown} of ${found.length}`;
  if (appendingFrom) results.children[appendingFrom]?.querySelector('h3 button').focus();
}

function applyState(changes, jump = false, updateNavigation = false) {
  visibleCount = PAGE_SIZE;
  Object.assign(state, changes);
  if (search.value !== state.query) search.value = state.query;
  select.value = state.sort;
  writeLocation(updateNavigation);
  if (updateNavigation) renderNavigation();
  renderResults();
  if (jump) byId('catalog').scrollIntoView({ block: 'start', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
}

function browse(section = 'all', collection = '', query = '') {
  applyState({ section, collection, tag: '', query, media: false, videos: false }, section !== 'all' || Boolean(collection || query), true);
  if (section === 'all' && !collection && !query) window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
}

function relatedEntries(entry) {
  return entries.filter(candidate => candidate.id !== entry.id)
    .map(candidate => ({ candidate, score: candidate.tags.filter(tag => entry.tags.includes(tag)).length }))
    .filter(result => result.score)
    .sort((first, second) => second.score - first.score)
    .slice(0, 3).map(result => result.candidate);
}

function openDetail(id, trigger) {
  const entry = items.get(id);
  if (!entry) return;
  const fromGrid = !dialog.open && Boolean(trigger);
  if (!dialog.open) detailTrigger = trigger;
  detailId = id;
  const related = relatedEntries(entry);
  const mainLink = entry.demo ?? entry.source;
  const mainLabel = entry.demo ? mediaLabel(entry) : entry.externalLabel ?? 'Open original source';
  stopPreview();

  detailBody.innerHTML = `<div class="detail-inner">
    <div class="detail-head"><div><span class="badge">${escapeHtml(label(entry))}</span><h2 id="detail-title">${escapeHtml(entry.title)}</h2><p class="byline">${escapeHtml(entry.author)}</p></div>
      <button type="button" class="icon-button" data-close aria-label="Close">${icon('close')}</button></div>
    <div id="media-slot">${mediaPoster(entry)}</div>
    ${entry.imageCredit ? `<span class="media-caption">${escapeHtml(entry.imageCredit)}</span>` : ''}
    <p class="description">${escapeHtml(entry.summary)}</p>

    <div class="detail-actions">${outLink(mainLink, mainLabel, 'button primary')}${entry.code && entry.code !== mainLink ? outLink(entry.code, 'Source code', 'button') : ''}${entry.source !== mainLink && entry.source !== entry.code ? outLink(entry.source, 'Original source', 'button') : ''}${entry.alternate ? outLink(entry.alternate, 'Case details', 'button') : ''}${saveButton(entry, true)}
      <button type="button" class="button" data-share>${icon('link')} Share link</button></div>

    <div class="tags">${entry.tags.map(tag => `<button type="button" class="tag" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`).join('')}</div>
    ${entry.prompt ? `<h3>Prompt</h3><pre>${escapeHtml(entry.prompt)}</pre><button type="button" class="button primary" data-prompt="${entry.id}">${icon('copy')} Copy for Codex</button>` : ''}
    ${related.length ? `<h3>Related resources</h3><div class="related">${related.map(item => `<button type="button" class="button" data-open="${item.id}">${escapeHtml(item.title)} <span aria-hidden="true">↗</span></button>`).join('')}</div>` : ''}
  </div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  detailBody.querySelector('[data-close]').focus();
  writeLocation(fromGrid);
}

function closeDetail(restore = true) {
  if (!dialog.open) return;
  const goBack = restore && history.state?.fromLibrary;
  const previous = detailTrigger;
  detailId = null;
  detailTrigger = null;
  document.body.append(toast);
  stopPreview();
  dialog.close();
  detailBody.replaceChildren();
  if (goBack) history.back();
  else writeLocation();
  if (restore) (previous?.isConnected ? previous : search).focus({ preventScroll: true });
}

function mediaPoster(entry, failed = false) {
  if (!hasMedia(entry)) return '';
  const poster = art(entry);
  if (!hasVideo(entry)) return `<div class="detail-image">${poster}</div>`;
  return `<button type="button" class="detail-image" data-play="${entry.id}">
    ${poster}<span class="play-label">${icon('play')}${failed ? 'Try again' : 'Play preview'}</span>
  </button>${failed ? '<p class="play-error" role="status">Video could not load. Check your connection and try again.</p>' : ''}`;
}

function stopPreview() {
  const player = detailBody.querySelector('video');
  if (!player) return;
  player.onerror = null;
  player.pause();
  player.removeAttribute('src');
  player.load();
}

function playPreview(id, trigger) {
  const entry = items.get(id);
  if (!entry || !hasVideo(entry)) return;
  if (!dialog.open) openDetail(id, trigger);
  const slot = byId('media-slot');
  const video = entry.previewVideo || entry.video;
  const title = 'Video — ' + entry.title;

  function youtube(key) {
    const frame = document.createElement('iframe');
    frame.className = 'detail-video';
    frame.title = title;
    frame.src = `https://www.youtube-nocookie.com/embed/${key}?autoplay=1&playsinline=1`;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    slot.replaceChildren(frame);
    frame.focus({ preventScroll: true });
  }

  if (isYouTube(video)) {
    youtube(video);
    return;
  }
  const player = document.createElement('video');
  player.className = 'detail-video';
  player.setAttribute('aria-label', title);
  player.controls = true;
  player.playsInline = true;
  if (entry.image) player.poster = entry.image;
  player.onloadedmetadata = () => {
    if (player.videoWidth && player.videoHeight) {
      player.style.setProperty('--ratio', player.videoWidth + ' / ' + player.videoHeight);
    }
  };
  player.onerror = () => {
    if (!player.isConnected) return;
    if (isYouTube(entry.video)) {
      youtube(entry.video);
      return;
    }
    slot.innerHTML = mediaPoster(entry, true);
    slot.querySelector('button').focus({ preventScroll: true });
  };
  slot.replaceChildren(player);
  player.src = video;
  player.focus({ preventScroll: true });
  // Start during the original tap. Keep native controls usable if autoplay is restricted.
  player.play().catch(error => {
    if (error.name === 'NotAllowedError' && player.isConnected) flash('Press play to start the video');
  });
}

function flash(message) {
  clearTimeout(toastTimer);
  (dialog.open ? dialog : document.body).append(toast);
  toast.textContent = message;
  toastTimer = setTimeout(() => { toast.textContent = ''; }, 2100);
}

async function copy(value, message, trigger) {
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(value);
  } catch {
    const field = document.createElement('textarea');
    field.value = value;
    field.className = 'visually-hidden';
    (dialog.open ? detailBody : document.body).append(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* The URL or prompt remains selectable. */ }
    field.remove();
    trigger.focus();
    if (!copied) { flash('Clipboard is unavailable'); return; }
  }
  flash(message);
}

function toggleSaved(entry) {
  const active = !saved.has(entry.id);
  if (active) saved.add(entry.id);
  else saved.delete(entry.id);
  writePreference('saved', [...saved]);
  renderNavigation();
  for (const button of document.querySelectorAll(`[data-save="${entry.id}"]`)) {
    const replacement = document.createElement('template');
    replacement.innerHTML = saveButton(entry, button.classList.contains('detail-save'));
    const next = replacement.content.firstElementChild;
    const focused = document.activeElement === button;
    button.replaceWith(next);
    if (focused) next.focus({ preventScroll: true });
  }
  if (state.section === 'saved') {
    renderResults();
    if (!dialog.open) byId('catalog-title').setAttribute('tabindex', '-1');
    if (!dialog.open) byId('catalog-title').focus({ preventScroll: true });
  }
  flash(active ? 'Saved to bookmarks' : 'Bookmark removed');
}

function renderTheme() {
  const dark = theme !== 'light';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]').content = dark ? '#101010' : '#f5f5f5';
  byId('theme').innerHTML = icon(dark ? 'sun' : 'moon');
  byId('theme').setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
}

byId('github').href = github;
byId('footer-github').href = github;
byId('submit').href = `${github}/issues/new?template=resource.md`;
byId('total-count').textContent = entries.length;
byId('grid-view').innerHTML = icon('grid');
byId('list-view').innerHTML = icon('list');
document.querySelector('.search-icon').innerHTML = icon('search');
renderTheme();
renderDiscovery();
renderNavigation();
if (items.has(initialDetail)) detailId = initialDetail;
applyState({});
openDetail(initialDetail);

byId('load-more').addEventListener('click', () => {
  const previousCount = visibleCount;
  visibleCount += PAGE_SIZE;
  renderResults(previousCount);
});
byId('with-media').addEventListener('click', () => applyState({ media: !state.media, videos: false }, true));
byId('videos').addEventListener('click', () => applyState({ videos: !state.videos, media: false }, true));
search.addEventListener('input', () => {
  applyState({ query: search.value });
  if (byId('discovery').hidden) byId('catalog').scrollIntoView({ block: 'start' });
  else window.scrollTo(0, 0);
});
select.addEventListener('change', () => applyState({ sort: select.value }));
document.addEventListener('keydown', event => {
  if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey || dialog.open || event.target.closest('input, textarea, select, [contenteditable]')) return;
  event.preventDefault();
  search.focus();
});
document.addEventListener('error', event => {
  if (event.target.classList?.contains('site-icon')) event.target.remove();
  if (event.target.classList?.contains('resource-image')) {
    event.target.hidden = true;
    if (event.target.closest('#media-slot')) detailBody.querySelector('.media-caption')?.setAttribute('hidden', '');
  }
}, true);
dialog.addEventListener('cancel', event => { event.preventDefault(); closeDetail(); });
dialog.addEventListener('click', event => { if (event.target === dialog) closeDetail(); });
window.addEventListener('popstate', () => {
  const linked = resolveId(new URL(location.href).searchParams.get('item'));
  const next = readLocation();
  const changed = Object.keys(next).some(key => state[key] !== next[key]);
  state = next;
  if (dialog.open && !items.has(linked)) {
    const previous = detailTrigger;
    closeDetail(false);
    if (previous?.isConnected) previous.focus({ preventScroll: true });
  }
  if (items.has(linked)) openDetail(linked);
  if (changed) {
    renderNavigation();
    applyState({});
  }
});

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const { open, section, collection, save, tag, prompt, play, reveal, deckStep, deckSelect, deckLayout } = button.dataset;
  if (open) openDetail(open, button);
  else if (reveal) revealFrame(button, items.get(reveal));
  else if (deckStep) setDeckPosition(deckPosition + Number(deckStep));
  else if (deckSelect) { byId('deck').focus({ preventScroll: true }); setDeckPosition(Number(deckSelect)); }
  else if (deckLayout) {
    byId('deck').dataset.layout = deckLayout;
    for (const control of document.querySelectorAll('[data-deck-layout]')) control.setAttribute('aria-pressed', String(control === button));
  }
  else if (section) {
    browse(section);
    byId('navigation').querySelector(`[data-section="${section}"]`)?.focus({ preventScroll: true });
  } else if (collection) browse('all', collection);
  else if (save) toggleSaved(items.get(save));
  else if (tag) {
    closeDetail(false);
    applyState({ section: 'all', collection: '', tag, query: '', videos: false, media: false }, true);
    renderNavigation();
    byId('active-filter').querySelector('button')?.focus({ preventScroll: true });
  }
  else if (prompt) {
    const entry = items.get(prompt);
    copy(`${entry.prompt}\n\nReference: ${entry.source}`, 'Prompt copied', button);
  } else if (play) playPreview(play, button);
  else if ('share' in button.dataset) {
    const link = new URL(location.pathname, location.origin);
    link.searchParams.set('item', detailId);
    copy(link.href, 'Link copied', button);
  }
  else if ('close' in button.dataset) closeDetail();
  else if ('clearTag' in button.dataset) { applyState({ tag: '' }, true); search.focus({ preventScroll: true }); }
  else if ('clear' in button.dataset) { applyState({ query: '', tag: '', media: false, videos: false }, true); search.focus({ preventScroll: true }); }
  else if ('global' in button.dataset) { browse('all', '', state.query); search.focus({ preventScroll: true }); }
  else if ('reset' in button.dataset) { browse(); search.focus({ preventScroll: true }); }
  else if (button.id === 'theme') {
    theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    writePreference('mono-theme', theme);
    renderTheme();
  } else if (button.id === 'grid-view' || button.id === 'list-view') {
    view = button.id === 'list-view' ? 'list' : 'grid';
    writePreference('view', view);
    renderResults();
  }
});
