(() => {
  'use strict';

  // ---- Icons ----
  const ICONS = {
    film: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/></svg>',
    hd: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 15V9M10 15V9M6 12h4M14 9v6h2a3 3 0 0 0 0-6h-2Z"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    flame: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    mic: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    palette: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    glasses: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2M2.5 13 5 7c.7-1.3 1.4-2 3-2M21.5 13 19 7c-.7-1.3-1.5-2-3-2"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    download: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
    bookmarkFilled: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
    grid: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    list: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    external: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    folder: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    tv: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/></svg>',
    heart: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  };

  const FALLBACK_PALETTES = [
    ['#1e3a8a', '#0f172a'],
    ['#7c2d12', '#1c1917'],
    ['#14532d', '#091510'],
    ['#4c1d95', '#170f28'],
    ['#881337', '#1a0b12'],
    ['#155e75', '#0b1820'],
    ['#713f12', '#1a140c'],
    ['#312e81', '#0f1024'],
  ];

  const PAGE_SIZE = 48;
  const WATCHLIST_KEY = 'dhakaflix_watchlist_v1';
  const VIEWMODE_KEY = 'dhakaflix_viewmode_v1';

  // ---- App State ----
  const state = {
    meta: null,
    catMap: new Map(),
    catCache: new Map(),
    epShardCache: new Map(),
    searchIndex: null,
    watchlist: loadWatchlist(),
    viewMode: localStorage.getItem(VIEWMODE_KEY) || 'grid',
    postersBlocked: false,
    movieLookup: new Map(), // temporary lookup for currently rendered movies
    filter: {
      text: '',
      quality: '',
      audio: '',
      sort: 'name-asc',
      limit: PAGE_SIZE,
      searchCat: '',
    },
    currentList: [],
    currentRouteKey: '',
    toastTimer: null,
  };

  // ---- Helpers ----
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatBytes(bytes) {
    const b = Number(bytes) || 0;
    if (b <= 0) return '—';
    const gb = b / (1024 ** 3);
    if (gb >= 1) return `${gb.toFixed(gb >= 10 ? 1 : 2)} GB`;
    const mb = b / (1024 ** 2);
    if (mb >= 1) return `${mb.toFixed(0)} MB`;
    return `${(b / 1024).toFixed(0)} KB`;
  }

  function formatDate(tsSec) {
    if (!tsSec) return '';
    try {
      return new Date(tsSec * 1000).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return '';
    }
  }

  function safeDecode(str) {
    try {
      return decodeURIComponent(str);
    } catch {
      return str;
    }
  }

  function fileNameFromPath(relPath) {
    const parts = String(relPath || '').split('/');
    return safeDecode(parts[parts.length - 1] || relPath);
  }

  function buildFullUrl(host, base, rel) {
    if (!rel) return '';
    if (/^https?:\/\//i.test(rel)) return rel;
    return `${host}${base}${rel}`;
  }

  function getPalette(title) {
    let hash = 0;
    const s = String(title || '');
    for (let i = 0; i < s.length; i++) {
      hash = ((hash << 5) - hash) + s.charCodeAt(i);
      hash |= 0;
    }
    return FALLBACK_PALETTES[Math.abs(hash) % FALLBACK_PALETTES.length];
  }

  function movieKey(m) {
    return `${m.catId}::${m.d}`;
  }

  function getQualityBadge(tags) {
    if (!Array.isArray(tags)) return '';
    for (const q of ['4K', '1080p', '3D', '720p', '480p']) {
      if (tags.includes(q)) return q;
    }
    return '';
  }

  function primarySize(m) {
    return m.f && m.f.length ? (Number(m.f[0][1]) || 0) : 0;
  }

  function loadWatchlist() {
    try {
      const raw = JSON.parse(localStorage.getItem(WATCHLIST_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function saveWatchlist() {
    try {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(state.watchlist));
    } catch {
      // ignore storage quota errors
    }
    updateSavedBadge();
  }

  function isSaved(key) {
    return state.watchlist.some((w) => w.key === key);
  }

  function toggleSave(movie) {
    const key = movieKey(movie);
    const idx = state.watchlist.findIndex((w) => w.key === key);
    if (idx >= 0) {
      state.watchlist.splice(idx, 1);
      showToast(`Removed "${movie.t}" from Saved`);
    } else {
      state.watchlist.unshift({
        key,
        catId: movie.catId,
        catName: movie.catName,
        host: movie.host,
        base: movie.base,
        t: movie.t,
        y: movie.y || '',
        g: movie.g || '',
        d: movie.d,
        p: movie.p || '',
        q: movie.q || [],
        f: movie.f || [],
        s: movie.s || [],
        k: movie.k || '',
        ts: movie.ts || 0,
        n: movie.n || '',
      });
      showToast(`Saved "${movie.t}"`);
    }
    saveWatchlist();
    return idx < 0;
  }

  function updateSavedBadge() {
    const el = document.getElementById('nav-saved-count');
    if (!el) return;
    const count = state.watchlist.length;
    el.textContent = count;
    el.classList.toggle('hidden', count === 0);
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  async function copyText(text, btnEl, label = 'Path copied!') {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(label);
      if (btnEl) {
        const orig = btnEl.innerHTML;
        btnEl.classList.add('copied');
        btnEl.innerHTML = `${ICONS.check} Copied`;
        setTimeout(() => {
          btnEl.classList.remove('copied');
          btnEl.innerHTML = orig;
        }, 1500);
      }
    } catch {
      prompt('Copy this path:', text);
    }
  }

  // ---- Data Loading ----
  async function loadMeta() {
    const res = await fetch('data/meta.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.meta = data;
    state.catMap = new Map(data.categories.map((c) => [c.id, c]));
    const footerStats = document.getElementById('footer-stats');
    if (footerStats) {
      footerStats.textContent = `${data.totalMovies.toLocaleString()} movies & series • Updated ${data.generatedAt}`;
    }
  }

  async function loadCategory(catId) {
    if (state.catCache.has(catId)) return state.catCache.get(catId);
    const metaCat = state.catMap.get(catId);
    if (!metaCat) throw new Error(`Unknown category: ${catId}`);
    const res = await fetch(`data/${catId}.json`);
    if (!res.ok) throw new Error(`Failed to load ${catId}`);
    const data = await res.json();
    const enriched = data.movies.map((m) => ({
      ...m,
      catId: data.id,
      catName: metaCat.shortName,
      host: data.host,
      base: data.base,
    }));
    state.catCache.set(catId, enriched);
    return enriched;
  }

  async function loadSearchIndex() {
    if (state.searchIndex) return state.searchIndex;
    const res = await fetch('data/search.json');
    if (!res.ok) throw new Error(`Failed to load search index`);
    state.searchIndex = await res.json();
    return state.searchIndex;
  }

  // Detect mixed content on HTTPS pages
  function probePosterAccess() {
    if (window.location.protocol !== 'https:') return;
    if (sessionStorage.getItem('dhakaflix_dismiss_poster_warn') === '1') return;
    const sample = state.meta?.recent?.find((r) => r.p);
    if (!sample) return;
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        showPosterWarning();
      }
    }, 3500);
    img.onload = () => {
      settled = true;
      clearTimeout(timer);
    };
    img.onerror = () => {
      settled = true;
      clearTimeout(timer);
      showPosterWarning();
    };
    img.src = buildFullUrl(sample.host, sample.base, sample.p);
  }

  function showPosterWarning() {
    state.postersBlocked = true;
    const el = document.getElementById('poster-warning');
    if (el) el.classList.remove('hidden');
  }

  // ---- Poster Rendering ----
  function renderPosterHtml(m, showOverlay = true) {
    const [c1, c2] = getPalette(m.t);
    const posterUrl = m.p ? buildFullUrl(m.host, m.base, m.p) : '';
    const fallback = `
      <div class="poster-fallback" style="--pf-1:${c1};--pf-2:${c2}">
        ${m.y ? `<span class="pf-year">${esc(m.y)}</span>` : ''}
        <span class="pf-title">${esc(m.t)}</span>
        <span class="pf-sub">${esc(m.catName || '')}</span>
      </div>
    `;
    if (!posterUrl || !showOverlay) return fallback;
    return `
      <img
        class="poster-img"
        src="${esc(posterUrl)}"
        alt="${esc(m.t)}"
        loading="lazy"
        decoding="async"
        referrerpolicy="no-referrer"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
      />
      <div class="poster-fallback" style="display:none;--pf-1:${c1};--pf-2:${c2}">
        ${m.y ? `<span class="pf-year">${esc(m.y)}</span>` : ''}
        <span class="pf-title">${esc(m.t)}</span>
        <span class="pf-sub">${esc(m.catName || '')}</span>
      </div>
    `;
  }

  function registerMovie(m) {
    const key = movieKey(m);
    state.movieLookup.set(key, m);
    return key;
  }

  function renderMovieCard(m) {
    const key = registerMovie(m);
    const quality = getQualityBadge(m.q);
    const isSeries = m.k === 's';
    const seasonCount = (m.s || []).length;
    const sizeStr = isSeries
      ? (seasonCount ? `${seasonCount} ${seasonCount === 1 ? 'Season' : 'Seasons'}` : 'Series')
      : formatBytes(primarySize(m));
    const fileCount = (m.f || []).length;
    const folderUrl = buildFullUrl(m.host, m.base, m.d);
    const primaryUrl = isSeries ? folderUrl : (fileCount ? buildFullUrl(m.host, m.base, m.f[0][0]) : folderUrl);
    const saved = isSaved(key);
    const audioTag = (m.q || []).find((t) => /Audio|Dub/.test(t)) || '';
    const tooltip = m.n || m.t;

    const dlBtn = isSeries
      ? `<button type="button" class="btn-act btn-dl" data-action="details" data-key="${esc(key)}" title="Browse ${seasonCount || ''} seasons &amp; episodes">${ICONS.folder} Seasons</button>`
      : (fileCount > 1
        ? `<button type="button" class="btn-act btn-dl" data-action="details" data-key="${esc(key)}" title="Choose from ${fileCount} video files">${ICONS.download} Files (${fileCount})</button>`
        : `<a class="btn-act btn-dl" href="${esc(primaryUrl)}" download target="_blank" rel="noopener" title="Download movie">${ICONS.download} Download</a>`);

    return `
      <article class="movie-card">
        <div class="poster-wrap" data-action="details" data-key="${esc(key)}" title="${esc(tooltip)}">
          ${renderPosterHtml(m)}
          <div class="poster-badges-top">
            ${quality ? `<span class="badge badge-quality">${esc(quality)}</span>` : '<span></span>'}
            <span class="badge ${isSeries ? 'badge-series' : 'badge-size'}">${esc(sizeStr)}</span>
          </div>
          ${!isSeries && fileCount > 1 ? `<span class="badge badge-multi">${fileCount} files</span>` : ''}
          <button type="button" class="bookmark-btn ${saved ? 'saved' : ''}" data-action="save" data-key="${esc(key)}" title="${saved ? 'Remove from Saved' : 'Save to Watchlist'}" aria-label="Save title">
            ${saved ? ICONS.bookmarkFilled : ICONS.bookmark}
          </button>
        </div>
        <div class="movie-body">
          <div class="movie-title" data-action="details" data-key="${esc(key)}" title="${esc(tooltip)}">${esc(m.t)}</div>
          <div class="movie-sub">
            ${m.r ? `<span class="tag-mini">#${m.r}</span>` : ''}
            ${m.y ? `<span>${esc(m.y)}</span>` : ''}
            ${audioTag ? `<span class="tag-mini">${esc(audioTag)}</span>` : (m.catName ? `<span class="tag-mini">${esc(m.catName)}</span>` : '')}
          </div>
          <div class="movie-actions">
            ${dlBtn}
            <button type="button" class="btn-act btn-copy" data-action="copy" data-url="${esc(primaryUrl)}" title="Copy direct HTTP link">${ICONS.copy} Copy Path</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderMovieRow(m) {
    const key = registerMovie(m);
    const quality = getQualityBadge(m.q);
    const isSeries = m.k === 's';
    const seasonCount = (m.s || []).length;
    const sizeStr = isSeries
      ? (seasonCount ? `${seasonCount} ${seasonCount === 1 ? 'Season' : 'Seasons'}` : 'Series')
      : formatBytes(primarySize(m));
    const fileCount = (m.f || []).length;
    const folderUrl = buildFullUrl(m.host, m.base, m.d);
    const primaryUrl = isSeries ? folderUrl : (fileCount ? buildFullUrl(m.host, m.base, m.f[0][0]) : folderUrl);
    const saved = isSaved(key);
    const dlBtn = isSeries
      ? `<button type="button" class="btn-act btn-dl" data-action="details" data-key="${esc(key)}">${ICONS.folder} ${seasonCount ? `Seasons (${seasonCount})` : 'Open'}</button>`
      : (fileCount > 1
        ? `<button type="button" class="btn-act btn-dl" data-action="details" data-key="${esc(key)}">${ICONS.download} Files (${fileCount})</button>`
        : `<a class="btn-act btn-dl" href="${esc(primaryUrl)}" download target="_blank" rel="noopener">${ICONS.download} Download</a>`);

    return `
      <article class="movie-row">
        <div class="row-thumb" data-action="details" data-key="${esc(key)}">
          ${renderPosterHtml(m)}
        </div>
        <div class="row-info" data-action="details" data-key="${esc(key)}">
          <div class="row-title" title="${esc(m.n || m.t)}">${m.r ? `#${m.r} ` : ''}${esc(m.t)}</div>
          <div class="row-meta">
            ${m.y ? `<span>${esc(m.y)}</span>` : ''}
            ${quality ? `<span class="badge badge-quality">${esc(quality)}</span>` : ''}
            ${(m.q || []).filter((t) => t !== quality).map((t) => `<span class="tag-mini">${esc(t)}</span>`).join('')}
            <span>${esc(sizeStr)}</span>
            ${m.catName ? `<span>• ${esc(m.catName)}</span>` : ''}
          </div>
        </div>
        <div class="row-actions">
          <button type="button" class="btn-act btn-copy" data-action="save" data-key="${esc(key)}" title="${saved ? 'Saved' : 'Save'}">
            ${saved ? ICONS.bookmarkFilled : ICONS.bookmark}
          </button>
          <button type="button" class="btn-act btn-copy" data-action="copy" data-url="${esc(primaryUrl)}">${ICONS.copy} Copy Path</button>
          ${dlBtn}
        </div>
      </article>
    `;
  }

  // ---- Filtering & Sorting ----
  function applyFilters(list) {
    const { text, quality, audio, sort } = state.filter;
    const q = text.trim().toLowerCase();
    let out = list.filter((m) => {
      if (q) {
        const hay = `${m.t} ${m.y || ''} ${m.g || ''} ${m.n || ''} ${(m.q || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (quality && !(m.q || []).includes(quality)) return false;
      if (audio && !(m.q || []).includes(audio)) return false;
      return true;
    });

    out = out.slice();
    switch (sort) {
      case 'name-asc':
        out.sort((a, b) => a.t.localeCompare(b.t));
        break;
      case 'name-desc':
        out.sort((a, b) => b.t.localeCompare(a.t));
        break;
      case 'recent':
        out.sort((a, b) => (b.ts || 0) - (a.ts || 0));
        break;
      case 'size-desc':
        out.sort((a, b) => primarySize(b) - primarySize(a));
        break;
      case 'size-asc':
        out.sort((a, b) => primarySize(a) - primarySize(b));
        break;
      case 'year-desc':
        out.sort((a, b) => (parseInt(b.y, 10) || 0) - (parseInt(a.y, 10) || 0) || a.t.localeCompare(b.t));
        break;
      case 'rank':
        out.sort((a, b) => (a.r || 9999) - (b.r || 9999));
        break;
      default:
        break;
    }
    return out;
  }

  function renderCollectionContent(containerId, showCount = true) {
    const wrap = document.getElementById(containerId);
    if (!wrap) return;
    const filtered = applyFilters(state.currentList);
    const slice = filtered.slice(0, state.filter.limit);
    const remaining = filtered.length - slice.length;

    if (!filtered.length) {
      wrap.innerHTML = `
        <div class="empty-state">
          <h3>No movies matched</h3>
          <p>Try clearing the filter or searching another year.</p>
        </div>
      `;
      return;
    }

    const itemsHtml = state.viewMode === 'list'
      ? `<div class="movie-list">${slice.map(renderMovieRow).join('')}</div>`
      : `<div class="movie-grid">${slice.map(renderMovieCard).join('')}</div>`;

    const countHtml = showCount
      ? `<div class="result-count">Showing <strong>${slice.length.toLocaleString()}</strong> of <strong>${filtered.length.toLocaleString()}</strong> movies</div>`
      : '';

    const moreHtml = remaining > 0
      ? `<div class="load-more-wrap">
          <button type="button" class="btn-outline" id="load-more-btn">Load more (${remaining.toLocaleString()} remaining)</button>
        </div>`
      : '';

    wrap.innerHTML = countHtml + itemsHtml + moreHtml;
    const moreBtn = document.getElementById('load-more-btn');
    if (moreBtn) {
      moreBtn.addEventListener('click', () => {
        state.filter.limit += PAGE_SIZE;
        renderCollectionContent(containerId, showCount);
      });
    }
  }

  function bindToolbar(containerId, showYearSort = false) {
    const textEl = document.getElementById('flt-text');
    const qEl = document.getElementById('flt-quality');
    const aEl = document.getElementById('flt-audio');
    const sEl = document.getElementById('flt-sort');
    const gridBtn = document.getElementById('view-grid-btn');
    const listBtn = document.getElementById('view-list-btn');

    let deb;
    textEl?.addEventListener('input', (e) => {
      clearTimeout(deb);
      deb = setTimeout(() => {
        state.filter.text = e.target.value;
        state.filter.limit = PAGE_SIZE;
        renderCollectionContent(containerId);
      }, 120);
    });
    qEl?.addEventListener('change', (e) => {
      state.filter.quality = e.target.value;
      state.filter.limit = PAGE_SIZE;
      renderCollectionContent(containerId);
    });
    aEl?.addEventListener('change', (e) => {
      state.filter.audio = e.target.value;
      state.filter.limit = PAGE_SIZE;
      renderCollectionContent(containerId);
    });
    sEl?.addEventListener('change', (e) => {
      state.filter.sort = e.target.value;
      state.filter.limit = PAGE_SIZE;
      renderCollectionContent(containerId);
    });
    gridBtn?.addEventListener('click', () => {
      state.viewMode = 'grid';
      localStorage.setItem(VIEWMODE_KEY, 'grid');
      gridBtn.classList.add('active');
      listBtn?.classList.remove('active');
      renderCollectionContent(containerId);
    });
    listBtn?.addEventListener('click', () => {
      state.viewMode = 'list';
      localStorage.setItem(VIEWMODE_KEY, 'list');
      listBtn.classList.add('active');
      gridBtn?.classList.remove('active');
      renderCollectionContent(containerId);
    });
    if (showYearSort && sEl) sEl.value = state.filter.sort;
  }

  function toolbarHtml({ placeholder = 'Filter movies...', hasRank = false, hasYearSort = false } = {}) {
    return `
      <div class="toolbar">
        <div class="toolbar-group">
          <input id="flt-text" type="search" placeholder="${esc(placeholder)}" value="${esc(state.filter.text)}" />
          <select id="flt-quality" aria-label="Filter by quality">
            <option value="">All Qualities</option>
            <option value="4K" ${state.filter.quality === '4K' ? 'selected' : ''}>4K</option>
            <option value="1080p" ${state.filter.quality === '1080p' ? 'selected' : ''}>1080p</option>
            <option value="720p" ${state.filter.quality === '720p' ? 'selected' : ''}>720p</option>
            <option value="3D" ${state.filter.quality === '3D' ? 'selected' : ''}>3D</option>
          </select>
          <select id="flt-audio" aria-label="Filter by audio">
            <option value="">All Audio</option>
            <option value="Dual Audio" ${state.filter.audio === 'Dual Audio' ? 'selected' : ''}>Dual Audio</option>
            <option value="Multi Audio" ${state.filter.audio === 'Multi Audio' ? 'selected' : ''}>Multi Audio</option>
            <option value="Hindi Dub" ${state.filter.audio === 'Hindi Dub' ? 'selected' : ''}>Hindi Dub</option>
            <option value="Bangla Dub" ${state.filter.audio === 'Bangla Dub' ? 'selected' : ''}>Bangla Dub</option>
          </select>
          <select id="flt-sort" aria-label="Sort movies">
            ${hasRank ? `<option value="rank" ${state.filter.sort === 'rank' ? 'selected' : ''}>IMDb Rank</option>` : ''}
            <option value="name-asc" ${state.filter.sort === 'name-asc' ? 'selected' : ''}>Name (A–Z)</option>
            <option value="name-desc" ${state.filter.sort === 'name-desc' ? 'selected' : ''}>Name (Z–A)</option>
            <option value="recent" ${state.filter.sort === 'recent' ? 'selected' : ''}>Recently Added</option>
            ${hasYearSort ? `<option value="year-desc" ${state.filter.sort === 'year-desc' ? 'selected' : ''}>Newest Year</option>` : ''}
            <option value="size-desc" ${state.filter.sort === 'size-desc' ? 'selected' : ''}>Largest File</option>
            <option value="size-asc" ${state.filter.sort === 'size-asc' ? 'selected' : ''}>Smallest File</option>
          </select>
        </div>
        <div class="view-toggle" role="group" aria-label="View mode">
          <button type="button" id="view-grid-btn" class="${state.viewMode === 'grid' ? 'active' : ''}" title="Grid view">${ICONS.grid}</button>
          <button type="button" id="view-list-btn" class="${state.viewMode === 'list' ? 'active' : ''}" title="List view">${ICONS.list}</button>
        </div>
      </div>
    `;
  }

  // ---- Views ----
  function renderHome() {
    const app = document.getElementById('app');
    const meta = state.meta;
    const totalYears = new Set();
    meta.categories.forEach((c) => {
      c.groups.forEach((g) => {
        if (/^\d{4}$/.test(g.name)) totalYears.add(g.name);
      });
    });

    const movieCats = meta.categories.filter((c) => c.kind !== 'series');
    const seriesCats = meta.categories.filter((c) => c.kind === 'series');

    const renderCatCard = (c) => `
      <a href="#/category/${encodeURIComponent(c.id)}" class="cat-card" style="--cat-accent:${c.accent}">
        <div class="cat-card-top">
          <div class="cat-icon">${ICONS[c.icon] || ICONS.film}</div>
          <span class="cat-arrow">${ICONS.arrowRight}</span>
        </div>
        <h3>${esc(c.name)}</h3>
        <p class="cat-desc">${esc(c.description)}</p>
        <div class="cat-meta">
          <span class="cat-count">${c.count.toLocaleString()} ${c.kind === 'series' ? 'series' : 'movies'}</span>
          <span>${esc(c.yearSpan || `${c.groups.length} groups`)}</span>
        </div>
      </a>
    `;

    const movieCatCards = movieCats.map(renderCatCard).join('');
    const seriesCatCards = seriesCats.map(renderCatCard).join('');
    const recentCards = (meta.recent || []).slice(0, 18).map((m) => renderMovieCard(m)).join('');

    app.innerHTML = `
      <section class="hero">
        <div class="hero-eyebrow">${ICONS.play} Local ISP Movie &amp; Series Hub</div>
        <h1>Browse <span>DhakaFlix</span> with posters, years &amp; one-click links.</h1>
        <p>No more digging through messy folders. Pick English Movies, Hindi Movies, South Indian, Bangla, TV Series, K-Drama or Anime — jump straight to any year, preview posters, download directly, or copy the link for IDM &amp; VLC.</p>
        <form id="hero-search-form" class="hero-search">
          <input id="hero-search-input" type="search" placeholder="Search any movie, TV series, K-Drama, anime or year..." autocomplete="off" />
          <button type="submit" class="btn-primary">Search</button>
        </form>
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-value">${meta.totalMovies.toLocaleString()}</span>
            <span class="stat-label">Movies &amp; Series</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">${meta.categories.length}</span>
            <span class="stat-label">Categories</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">${totalYears.size}</span>
            <span class="stat-label">Years Covered</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">${esc(meta.generatedAt.split(' ')[0])}</span>
            <span class="stat-label">Last Updated</span>
          </div>
        </div>
      </section>

      ${seriesCats.length ? `
      <section class="section">
        <div class="section-header">
          <div>
            <h2>TV, K-Drama &amp; Anime Series</h2>
            <p class="section-subtitle">Browse seasons with posters, direct folder links &amp; copy path</p>
          </div>
        </div>
        <div class="category-grid">${seriesCatCards}</div>
      </section>
      ` : ''}

      <section class="section">
        <div class="section-header">
          <div>
            <h2>Movie Categories</h2>
            <p class="section-subtitle">Choose a category to explore year-wise movie collections</p>
          </div>
        </div>
        <div class="category-grid">${movieCatCards}</div>
      </section>

      <section class="section">
        <div class="section-header">
          <div>
            <h2>Recently Added</h2>
            <p class="section-subtitle">Latest uploads detected across your ISP movie &amp; series servers</p>
          </div>
        </div>
        <div class="movie-grid">${recentCards}</div>
      </section>
    `;

    document.getElementById('hero-search-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('hero-search-input').value.trim();
      if (val) window.location.hash = `#/search?q=${encodeURIComponent(val)}`;
    });
  }

  function renderCategory(catId) {
    const app = document.getElementById('app');
    const cat = state.catMap.get(catId);
    if (!cat) {
      app.innerHTML = `<div class="empty-state"><h3>Category not found</h3><p><a href="#/" style="color:var(--accent)">Return Home</a></p></div>`;
      return;
    }

    const maxCount = Math.max(...cat.groups.map((g) => g.count), 1);
    const isLang = cat.mode === 'subcats';

    const yearCards = cat.groups.map((g) => {
      const pct = Math.max(4, Math.round((g.count / maxCount) * 100));
      const isText = g.name.length > 6;
      return `
        <a href="#/category/${encodeURIComponent(cat.id)}/${encodeURIComponent(g.name)}" class="year-card" style="--cat-accent:${cat.accent}">
          <span class="year-label ${isText ? 'is-text' : ''}">${esc(g.name)}</span>
          <span class="year-count">${g.count.toLocaleString()} ${g.count === 1 ? 'movie' : 'movies'}</span>
          <div class="year-bar"><span style="width:${pct}%"></span></div>
        </a>
      `;
    }).join('');

    app.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Home</a>
        <span class="crumb-sep">/</span>
        <span class="crumb-current">${esc(cat.name)}</span>
      </nav>
      <div class="page-header">
        <div>
          <h1 class="page-title">${esc(cat.name)}</h1>
          <p class="page-meta">${cat.count.toLocaleString()} ${cat.kind === 'series' ? 'series' : 'movies'} across ${cat.groups.length} ${isLang ? 'languages' : 'years & collections'}</p>
        </div>
        <div class="page-actions">
          <a href="#/category/${encodeURIComponent(cat.id)}/__all__" class="btn-outline">Browse All (${cat.count.toLocaleString()})</a>
          <a href="${esc(cat.host + cat.base)}" target="_blank" rel="noopener" class="btn-outline">${ICONS.external} Server Folder</a>
        </div>
      </div>

      <section class="section">
        <div class="year-grid">${yearCards}</div>
      </section>
    `;
  }

  async function renderGroup(catId, groupName) {
    const app = document.getElementById('app');
    const cat = state.catMap.get(catId);
    if (!cat) {
      app.innerHTML = `<div class="empty-state"><h3>Category not found</h3></div>`;
      return;
    }

    const isAll = groupName === '__all__';
    const routeKey = `${catId}/${groupName}`;
    if (state.currentRouteKey !== routeKey) {
      state.currentRouteKey = routeKey;
      state.filter.text = '';
      state.filter.quality = '';
      state.filter.audio = '';
      state.filter.limit = PAGE_SIZE;
      state.filter.sort = catId === 'imdb-top-250' ? 'rank' : (isAll ? 'year-desc' : 'name-asc');
    }

    app.innerHTML = `
      <div class="loading-screen">
        <div class="spinner"></div>
        <p>Loading ${esc(cat.name)}…</p>
      </div>
    `;

    try {
      const allMovies = await loadCategory(catId);
      const list = isAll ? allMovies : allMovies.filter((m) => m.g === groupName);
      state.currentList = list;

      const pills = `
        <a href="#/category/${encodeURIComponent(cat.id)}/__all__" class="year-pill ${isAll ? 'active' : ''}">All</a>
        ${cat.groups.map((g) => `
          <a href="#/category/${encodeURIComponent(cat.id)}/${encodeURIComponent(g.name)}" class="year-pill ${!isAll && g.name === groupName ? 'active' : ''}">${esc(g.name)}</a>
        `).join('')}
      `;

      const displayGroup = isAll ? 'All Movies' : groupName;

      app.innerHTML = `
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">Home</a>
          <span class="crumb-sep">/</span>
          <a href="#/category/${encodeURIComponent(cat.id)}">${esc(cat.name)}</a>
          <span class="crumb-sep">/</span>
          <span class="crumb-current">${esc(displayGroup)}</span>
        </nav>

        <div class="page-header">
          <div>
            <h1 class="page-title">${esc(cat.name)} <span style="color:var(--accent)">${esc(displayGroup)}</span></h1>
            <p class="page-meta">${list.length.toLocaleString()} ${cat.kind === 'series' ? 'series' : (list.length === 1 ? 'movie' : 'movies')} available with direct links &amp; copy path</p>
          </div>
          <div class="page-actions">
            <a href="#/category/${encodeURIComponent(cat.id)}" class="btn-outline">All ${cat.mode === 'subcats' ? 'Languages' : 'Years'}</a>
          </div>
        </div>

        <div class="year-pills" aria-label="Switch year or group">${pills}</div>
        ${toolbarHtml({
          placeholder: `Filter inside ${displayGroup}...`,
          hasRank: catId === 'imdb-top-250',
          hasYearSort: isAll || cat.mode === 'subcats',
        })}
        <div id="movies-container"></div>
      `;

      bindToolbar('movies-container', isAll || cat.mode === 'subcats');
      renderCollectionContent('movies-container');

      // Keep active pill scrolled into view
      const activePill = app.querySelector('.year-pill.active');
      if (activePill) activePill.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
    } catch (err) {
      app.innerHTML = `<div class="empty-state"><h3>Failed to load movies</h3><p>${esc(err.message)}</p></div>`;
    }
  }

  async function renderSearch(query) {
    const app = document.getElementById('app');
    const q = (query || '').trim();
    const headerInput = document.getElementById('global-search-input');
    if (headerInput && headerInput.value !== q) headerInput.value = q;

    if (!q) {
      app.innerHTML = `
        <div class="empty-state">
          <h3>Type a movie name or year to search</h3>
          <p>Instant search across all ${state.meta.totalMovies.toLocaleString()} indexed DhakaFlix movies.</p>
        </div>
      `;
      return;
    }

    app.innerHTML = `
      <div class="loading-screen">
        <div class="spinner"></div>
        <p>Searching "${esc(q)}"…</p>
      </div>
    `;

    try {
      const index = await loadSearchIndex();
      const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      const matches = [];
      const catCounts = new Map();

      for (let i = 0; i < index.length; i++) {
        const entry = index[i]; // [title, year, catId, group, idx, tags]
        const hay = `${entry[0]} ${entry[1]} ${entry[3]} ${entry[5]}`.toLowerCase();
        let ok = true;
        for (let t = 0; t < terms.length; t++) {
          if (!hay.includes(terms[t])) {
            ok = false;
            break;
          }
        }
        if (ok) {
          matches.push(entry);
          catCounts.set(entry[2], (catCounts.get(entry[2]) || 0) + 1);
        }
      }

      const activeCat = state.filter.searchCat && catCounts.has(state.filter.searchCat)
        ? state.filter.searchCat
        : '';

      const filteredMatches = activeCat
        ? matches.filter((e) => e[2] === activeCat)
        : matches;

      // Sort by exact prefix match then newest year
      const qLow = q.toLowerCase();
      filteredMatches.sort((a, b) => {
        const aExact = a[0].toLowerCase() === qLow ? 2 : (a[0].toLowerCase().startsWith(qLow) ? 1 : 0);
        const bExact = b[0].toLowerCase() === qLow ? 2 : (b[0].toLowerCase().startsWith(qLow) ? 1 : 0);
        if (aExact !== bExact) return bExact - aExact;
        return (parseInt(b[1], 10) || 0) - (parseInt(a[1], 10) || 0) || a[0].localeCompare(b[0]);
      });

      const capped = filteredMatches.slice(0, 120);
      const neededCats = [...new Set(capped.map((e) => e[2]))];
      await Promise.all(neededCats.map((cid) => loadCategory(cid)));

      const movies = capped
        .map((e) => state.catCache.get(e[2])?.[e[4]])
        .filter(Boolean);

      const catPills = `
        <button type="button" class="year-pill ${!activeCat ? 'active' : ''}" data-search-cat="">All (${matches.length})</button>
        ${[...catCounts.entries()]
          .sort((a, b) => b[1] - a[1])
          .map(([cid, cnt]) => {
            const name = state.catMap.get(cid)?.shortName || cid;
            return `<button type="button" class="year-pill ${activeCat === cid ? 'active' : ''}" data-search-cat="${esc(cid)}">${esc(name)} (${cnt})</button>`;
          })
          .join('')}
      `;

      app.innerHTML = `
        <nav class="breadcrumb">
          <a href="#/">Home</a>
          <span class="crumb-sep">/</span>
          <span class="crumb-current">Search: "${esc(q)}"</span>
        </nav>
        <div class="page-header">
          <div>
            <h1 class="page-title">Search Results</h1>
            <p class="page-meta">${filteredMatches.length.toLocaleString()} ${filteredMatches.length === 1 ? 'title' : 'titles'} matched "${esc(q)}"${filteredMatches.length > 120 ? ' (showing top 120)' : ''}</p>
          </div>
        </div>
        ${matches.length ? `<div class="year-pills">${catPills}</div>` : ''}
        ${movies.length
          ? `<div class="movie-grid">${movies.map(renderMovieCard).join('')}</div>`
          : `<div class="empty-state"><h3>No movies found for "${esc(q)}"</h3><p>Try a shorter keyword or just the release year.</p></div>`
        }
      `;

      app.querySelectorAll('[data-search-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.filter.searchCat = btn.getAttribute('data-search-cat') || '';
          renderSearch(q);
        });
      });
    } catch (err) {
      app.innerHTML = `<div class="empty-state"><h3>Search failed</h3><p>${esc(err.message)}</p></div>`;
    }
  }

  function renderWatchlist() {
    const app = document.getElementById('app');
    const saved = state.watchlist;

    app.innerHTML = `
      <nav class="breadcrumb">
        <a href="#/">Home</a>
        <span class="crumb-sep">/</span>
        <span class="crumb-current">Saved Watchlist</span>
      </nav>
      <div class="page-header">
        <div>
          <h1 class="page-title">Saved Movies</h1>
          <p class="page-meta">${saved.length} ${saved.length === 1 ? 'movie' : 'movies'} saved locally in your browser</p>
        </div>
        ${saved.length ? `<button type="button" class="btn-outline" id="clear-watchlist-btn">Clear All</button>` : ''}
      </div>
      ${saved.length
        ? `<div class="movie-grid">${saved.map(renderMovieCard).join('')}</div>`
        : `<div class="empty-state"><h3>No saved movies yet</h3><p>Click the bookmark icon on any movie poster to keep it here for later.</p></div>`
      }
    `;

    document.getElementById('clear-watchlist-btn')?.addEventListener('click', () => {
      if (confirm('Clear all saved movies from your watchlist?')) {
        state.watchlist = [];
        saveWatchlist();
        renderWatchlist();
      }
    });
  }

  // ---- Modals ----
  function shardForTitle(title) {
    const ch = String(title || '').trim().charAt(0).toLowerCase();
    return ch >= 'a' && ch <= 'z' ? ch : '0';
  }

  async function loadShowEpisodes(movie) {
    const shard = shardForTitle(movie.t);
    const cacheKey = `${movie.catId}_${shard}`;
    let shardData = state.epShardCache.get(cacheKey);
    if (!shardData) {
      const res = await fetch(`data/eps/${cacheKey}.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      shardData = await res.json();
      state.epShardCache.set(cacheKey, shardData);
    }
    return shardData[movie.d] || null;
  }

  function extractEpLabel(fname) {
    const m = fname.match(/\bS(\d{1,2})\s*E(\d{1,3})\b/i);
    if (m) return `S${m[1].padStart(2, '0')}E${m[2].padStart(2, '0')}`;
    const m2 = fname.match(/\b(?:Ep|Episode|E)[\s._\-]*(\d{1,3})\b/i);
    if (m2) return `E${m2[1].padStart(2, '0')}`;
    return '';
  }

  function renderSeasonEpisodesPanel(movie, epMap, activeSeason) {
    const seasonNames = Object.keys(epMap || {});
    if (!seasonNames.length) {
      return '<p class="ep-empty">No episode list indexed yet — use the folder link below.</p>';
    }
    const current = seasonNames.includes(activeSeason) ? activeSeason : seasonNames[0];
    const eps = epMap[current] || [];
    const showBase = buildFullUrl(movie.host, movie.base, movie.d);
    const allUrls = eps.map(([rel]) => `${showBase}${rel}`).join('\n');
    const seasonFolderObj = (movie.s || []).find(([n]) => n === current);
    const seasonFolderUrl = seasonFolderObj
      ? buildFullUrl(movie.host, movie.base, seasonFolderObj[1])
      : `${showBase}${encodeURIComponent(current)}/`;

    const tabsHtml = `
      <div class="season-tabs" role="tablist" aria-label="Seasons">
        ${seasonNames.map((sname) => `
          <button type="button" role="tab" aria-selected="${sname === current}" class="season-tab ${sname === current ? 'active' : ''}" data-season-tab="${esc(sname)}">
            ${esc(sname)} <span class="season-tab-cnt">${(epMap[sname] || []).length}</span>
          </button>
        `).join('')}
      </div>
    `;

    const totalBytes = eps.reduce((sum, [, sz]) => sum + (Number(sz) || 0), 0);

    const headerHtml = `
      <div class="season-ep-toolbar">
        <div class="season-ep-meta">
          <strong>${esc(current)}</strong> • ${eps.length} ${eps.length === 1 ? 'episode' : 'episodes'} (${esc(formatBytes(totalBytes))})
        </div>
        <div class="file-buttons">
          <button type="button" class="btn-act btn-copy" data-action="copy" data-url="${esc(allUrls)}" title="Copy every episode link in this season (one per line) for IDM">${ICONS.copy} Copy All Links</button>
          <a class="btn-act btn-copy" href="${esc(seasonFolderUrl)}" target="_blank" rel="noopener">${ICONS.external} Folder</a>
        </div>
      </div>
    `;

    const listHtml = eps.map(([rel, size], idx) => {
      const fullUrl = `${showBase}${rel}`;
      const fname = fileNameFromPath(rel);
      const epTag = extractEpLabel(fname) || `E${String(idx + 1).padStart(2, '0')}`;
      const vlcUrl = `vlc://${fullUrl}`;
      return `
        <div class="ep-row">
          <div class="ep-row-left">
            <span class="ep-badge">${esc(epTag)}</span>
            <div class="ep-info">
              <div class="ep-fname" title="${esc(fname)}">${esc(fname)}</div>
              <div class="ep-size">${esc(formatBytes(size))}</div>
            </div>
          </div>
          <div class="ep-row-actions">
            <a class="btn-act btn-dl" href="${esc(fullUrl)}" download target="_blank" rel="noopener" title="Download episode">${ICONS.download} Download</a>
            <button type="button" class="btn-act btn-copy" data-action="copy" data-url="${esc(fullUrl)}" title="Copy episode link">${ICONS.copy} Copy</button>
            <a class="btn-act btn-copy ep-vlc-btn" href="${esc(vlcUrl)}" title="Open in VLC">${ICONS.play}</a>
          </div>
        </div>
      `;
    }).join('');

    return `${tabsHtml}${headerHtml}<div class="ep-list">${listHtml}</div>`;
  }

  function openMovieModal(movie) {
    if (!movie) return;
    const modal = document.getElementById('movie-modal');
    const body = document.getElementById('movie-modal-body');
    const folderUrl = buildFullUrl(movie.host, movie.base, movie.d);
    const saved = isSaved(movieKey(movie));
    const isSeries = movie.k === 's';
    const seasons = movie.s || [];

    const seriesFallbackHtml = isSeries && seasons.length ? `
      <div class="modal-files">
        <div class="modal-files-title">Seasons (${seasons.length})</div>
        ${seasons.map(([sname, rel]) => {
          const sUrl = buildFullUrl(movie.host, movie.base, rel);
          return `
            <div class="file-item">
              <div class="file-meta-row">
                <span class="file-name">${esc(sname)}</span>
                <div class="file-buttons">
                  <a class="btn-act btn-dl" href="${esc(sUrl)}" target="_blank" rel="noopener">${ICONS.external} Open Folder</a>
                  <button type="button" class="btn-act btn-copy" data-action="copy" data-url="${esc(sUrl)}">${ICONS.copy} Copy Path</button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    ` : '';

    const filesHtml = (movie.f || []).map(([rel, size]) => {
      const fullUrl = buildFullUrl(movie.host, movie.base, rel);
      const fname = fileNameFromPath(rel);
      const vlcUrl = `vlc://${fullUrl}`;
      return `
        <div class="file-item">
          <div class="file-name">${esc(fname)}</div>
          <div class="file-meta-row">
            <span class="file-size">${esc(formatBytes(size))}</span>
            <div class="file-buttons">
              <a class="btn-act btn-dl" href="${esc(fullUrl)}" download target="_blank" rel="noopener">${ICONS.download} Download</a>
              <button type="button" class="btn-act btn-copy" data-action="copy" data-url="${esc(fullUrl)}">${ICONS.copy} Copy Link</button>
              <a class="btn-act btn-copy" href="${esc(vlcUrl)}" title="Open in VLC (if installed)">${ICONS.play} VLC</a>
            </div>
          </div>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      <div class="movie-modal-grid">
        <div class="modal-poster">${renderPosterHtml(movie)}</div>
        <div class="modal-main-col">
          <div class="modal-title-row">
            <h2 id="modal-title">${esc(movie.t)}</h2>
            ${movie.n && movie.n !== movie.t ? `<div class="modal-raw-name">${esc(movie.n)}</div>` : ''}
          </div>
          <div class="modal-tags">
            ${isSeries ? `<span class="modal-tag accent">TV Series</span>` : ''}
            ${movie.r ? `<span class="modal-tag accent">IMDb #${movie.r}</span>` : ''}
            ${movie.y ? `<span class="modal-tag accent">${esc(movie.y)}</span>` : ''}
            ${movie.catName ? `<span class="modal-tag">${esc(movie.catName)}</span>` : ''}
            ${(movie.q || []).map((t) => `<span class="modal-tag">${esc(t)}</span>`).join('')}
            ${movie.ts ? `<span class="modal-tag">Added ${esc(formatDate(movie.ts))}</span>` : ''}
          </div>

          ${isSeries ? `
            <div id="series-episodes-root" class="series-episodes-root">
              <div class="ep-loading"><div class="spinner spinner-sm"></div> Loading seasons &amp; episodes…</div>
            </div>
          ` : `
            <div class="modal-files">
              <div class="modal-files-title">Video Files (${(movie.f || []).length})</div>
              ${filesHtml || '<p style="color:var(--text-muted)">No video files found.</p>'}
            </div>
          `}

          <div class="modal-extra-actions">
            <button type="button" class="btn-act btn-copy" data-action="copy" data-url="${esc(folderUrl)}">${ICONS.folder} Copy Show Path</button>
            <a class="btn-act btn-copy" href="${esc(folderUrl)}" target="_blank" rel="noopener">${ICONS.external} Open Folder</a>
            <button type="button" class="btn-act btn-copy" id="modal-save-btn" data-key="${esc(movieKey(movie))}">
              ${saved ? ICONS.bookmarkFilled : ICONS.bookmark} ${saved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    if (isSeries) {
      const epRoot = document.getElementById('series-episodes-root');
      const renderInto = (epMap, selectedSeason) => {
        if (!epRoot || !document.body.contains(epRoot)) return;
        epRoot.innerHTML = renderSeasonEpisodesPanel(movie, epMap, selectedSeason);
        epRoot.querySelectorAll('[data-season-tab]').forEach((tab) => {
          tab.addEventListener('click', () => {
            renderInto(epMap, tab.getAttribute('data-season-tab'));
          });
        });
      };

      loadShowEpisodes(movie)
        .then((epMap) => {
          if (epMap && Object.keys(epMap).length) {
            renderInto(epMap, Object.keys(epMap)[0]);
          } else if (epRoot) {
            epRoot.innerHTML = seriesFallbackHtml || '<p class="ep-empty">No episodes found for this show.</p>';
          }
        })
        .catch(() => {
          if (epRoot) epRoot.innerHTML = seriesFallbackHtml || '<p class="ep-empty">Could not load episode list.</p>';
        });
    }

    document.getElementById('modal-save-btn')?.addEventListener('click', (e) => {
      const nowSaved = toggleSave(movie);
      e.currentTarget.innerHTML = `${nowSaved ? ICONS.bookmarkFilled : ICONS.bookmark} ${nowSaved ? 'Saved' : 'Save'}`;
      syncBookmarkButtons(movieKey(movie), nowSaved);
    });
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
    if (document.querySelectorAll('.modal-backdrop:not(.hidden)').length === 0) {
      document.body.style.overflow = '';
    }
  }

  function openHelpModal() {
    document.getElementById('help-modal')?.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function syncBookmarkButtons(key, nowSaved) {
    document.querySelectorAll(`.bookmark-btn[data-key="${CSS.escape(key)}"]`).forEach((btn) => {
      btn.classList.toggle('saved', nowSaved);
      btn.innerHTML = nowSaved ? ICONS.bookmarkFilled : ICONS.bookmark;
      btn.title = nowSaved ? 'Remove from Saved' : 'Save to Watchlist';
    });
  }

  // ---- Router ----
  function updateActiveNav(route) {
    document.querySelectorAll('.nav-links a').forEach((a) => {
      const nav = a.getAttribute('data-nav');
      let isActive = false;
      if (route.type === 'home' && nav === 'home') isActive = true;
      if (route.type === 'watchlist' && nav === 'watchlist') isActive = true;
      if ((route.type === 'category' || route.type === 'group') && nav === route.catId) isActive = true;
      a.classList.toggle('active', isActive);
    });
  }

  function parseRoute() {
    const raw = (window.location.hash || '#/').slice(1);
    const [pathPart, queryPart] = raw.split('?');
    const segments = pathPart.split('/').filter(Boolean).map(safeDecode);
    const params = new URLSearchParams(queryPart || '');

    if (segments.length === 0) return { type: 'home' };
    if (segments[0] === 'watchlist') return { type: 'watchlist' };
    if (segments[0] === 'search') return { type: 'search', query: params.get('q') || '' };
    if (segments[0] === 'category' && segments[1] && segments[2]) {
      return { type: 'group', catId: segments[1], group: segments[2] };
    }
    if (segments[0] === 'category' && segments[1]) {
      return { type: 'category', catId: segments[1] };
    }
    return { type: 'home' };
  }

  function handleRoute() {
    if (!state.meta) return;
    const route = parseRoute();
    updateActiveNav(route);
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (route.type === 'home') renderHome();
    else if (route.type === 'category') renderCategory(route.catId);
    else if (route.type === 'group') renderGroup(route.catId, route.group);
    else if (route.type === 'search') renderSearch(route.query);
    else if (route.type === 'watchlist') renderWatchlist();
  }

  // ---- Global Event Delegation ----
  function bindEvents() {
    document.addEventListener('click', (e) => {
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      const action = actionEl.getAttribute('data-action');
      if (action === 'copy') {
        e.preventDefault();
        e.stopPropagation();
        const url = actionEl.getAttribute('data-url');
        if (url) copyText(url, actionEl);
      } else if (action === 'save') {
        e.preventDefault();
        e.stopPropagation();
        const key = actionEl.getAttribute('data-key');
        const movie = state.movieLookup.get(key) || state.watchlist.find((w) => w.key === key);
        if (movie) {
          const nowSaved = toggleSave(movie);
          syncBookmarkButtons(key, nowSaved);
          if (parseRoute().type === 'watchlist') renderWatchlist();
        }
      } else if (action === 'details') {
        e.preventDefault();
        const key = actionEl.getAttribute('data-key');
        const movie = state.movieLookup.get(key) || state.watchlist.find((w) => w.key === key);
        if (movie) openMovieModal(movie);
      }
    });

    document.getElementById('global-search-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('global-search-input').value.trim();
      state.filter.searchCat = '';
      window.location.hash = `#/search?q=${encodeURIComponent(val)}`;
    });

    document.getElementById('movie-modal-close')?.addEventListener('click', () => closeModal('movie-modal'));
    document.getElementById('movie-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'movie-modal') closeModal('movie-modal');
    });

    document.getElementById('help-modal-close')?.addEventListener('click', () => closeModal('help-modal'));
    document.getElementById('help-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'help-modal') closeModal('help-modal');
    });
    document.getElementById('open-help-btn')?.addEventListener('click', openHelpModal);
    document.getElementById('footer-help-btn')?.addEventListener('click', openHelpModal);
    document.getElementById('open-poster-help')?.addEventListener('click', openHelpModal);

    document.getElementById('dismiss-poster-warning')?.addEventListener('click', () => {
      sessionStorage.setItem('dhakaflix_dismiss_poster_warn', '1');
      document.getElementById('poster-warning')?.classList.add('hidden');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('movie-modal');
        closeModal('help-modal');
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        document.getElementById('global-search-input')?.focus();
      }
    });

    window.addEventListener('hashchange', handleRoute);
  }

  // ---- Init ----
  async function init() {
    updateSavedBadge();
    bindEvents();
    try {
      await loadMeta();
      handleRoute();
      probePosterAccess();
    } catch (err) {
      document.getElementById('app').innerHTML = `
        <div class="empty-state">
          <h3>Could not load movie catalog</h3>
          <p>${esc(err.message)}. Make sure you open this via <code>start.bat</code> (HTTP server) or GitHub Pages — not by double-clicking <code>index.html</code> directly.</p>
        </div>
      `;
    }
  }

  init();
})();
