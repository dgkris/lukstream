/**
 * Lukstream Widget — embeddable celebrity commerce widget
 * Usage: <script src="https://cdn.lukstream.com/widget.js"
 *          data-site-key="lk_xxx"
 *          data-layout="grid"
 *          data-theme="light"
 *          data-limit="8">
 *        </script>
 */

const API_BASE = 'https://api.lukstream.com';

const css = `
.lkw { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; box-sizing: border-box; color: #1A1918; }
.lkw *, .lkw *::before, .lkw *::after { box-sizing: inherit; }
.lkw--light { background: #FAFAF8; }
.lkw--dark { background: #1A1918; color: #F5F4F0; }
.lkw-head { padding: 20px 20px 12px; display: flex; flex-direction: column; gap: 8px; }
.lkw-eyebrow { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #C84B31; font-weight: 600; }
.lkw-h { margin: 0; font-size: 20px; font-weight: 700; line-height: 1.2; }
.lkw-sub { margin: 0; font-size: 13px; color: #6B6864; line-height: 1.5; }
.lkw-pills { display: flex; gap: 6px; flex-wrap: wrap; padding: 0 20px 12px; }
.lkw-pill { border: 1px solid #E8E6E0; background: transparent; border-radius: 20px; padding: 4px 12px; font-size: 12px; cursor: pointer; transition: all 0.15s; color: #6B6864; }
.lkw-pill:hover, .lkw-pill.is-active { background: #C84B31; color: #fff; border-color: #C84B31; }
.lkw-grid-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 12px; padding: 0 20px 16px; }
.lkw-card { border-radius: 10px; overflow: hidden; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.08); transition: transform 0.15s, box-shadow 0.15s; }
.lkw-card:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.12); }
.lkw-card--dark { background: #2A2928; }
.lkw-card-img { aspect-ratio: 3/4; display: flex; align-items: flex-end; position: relative; overflow: hidden; }
.lkw-card-fig { position: absolute; inset: 0; width: 100%; height: 100%; }
.lkw-card-claim { position: absolute; bottom: 8px; left: 8px; background: rgba(0,0,0,0.55); color: #fff; font-size: 10px; padding: 3px 7px; border-radius: 12px; display: flex; align-items: center; gap: 4px; }
.lkw-card-body { padding: 10px 12px; }
.lkw-card-celeb { font-size: 11px; color: #C84B31; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
.lkw-card-title { margin: 2px 0 8px; font-size: 13px; font-weight: 600; line-height: 1.35; }
.lkw-card-thumbs { display: flex; gap: 4px; margin-bottom: 10px; }
.lkw-card-thumb { width: 26px; height: 26px; border-radius: 4px; }
.lkw-card-thumb-more { width: 26px; height: 26px; border-radius: 4px; background: #E8E6E0; display: flex; align-items: center; justify-content: center; font-size: 10px; color: #6B6864; }
.lkw-card-foot { display: flex; align-items: center; justify-content: space-between; }
.lkw-card-price { font-size: 12px; font-weight: 700; color: #1A1918; }
.lkw-card-cta { background: #C84B31; color: #fff; border: none; border-radius: 6px; padding: 6px 10px; font-size: 11px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 4px; transition: background 0.15s; }
.lkw-card-cta:hover { background: #A83828; }
.lkw-foot { padding: 10px 20px; border-top: 1px solid #E8E6E0; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.lkw-disclosure { font-size: 10px; color: #A8A5A0; line-height: 1.4; flex: 1; }
.lkw-credit { display: flex; align-items: center; gap: 4px; font-size: 10px; color: #A8A5A0; white-space: nowrap; }
.lkw-credit-brand { font-weight: 700; color: #C84B31; }
.lkw-skel { background: linear-gradient(90deg, #f0efed 25%, #e8e6e0 50%, #f0efed 75%); background-size: 200% 100%; animation: lkw-skel 1.4s ease infinite; }
@keyframes lkw-skel { 0% { background-position: 200% 0 } 100% { background-position: -200% 0 } }
.lkw-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px 20px; gap: 8px; text-align: center; }
.lkw-empty-title { font-weight: 600; font-size: 15px; }
.lkw-empty-body { font-size: 13px; color: #6B6864; }
/* Carousel */
.lkw--carousel .lkw-carousel-head { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px 12px; }
.lkw--carousel .lkw-carousel-controls { display: flex; gap: 6px; }
.lkw-carousel-btn { width: 30px; height: 30px; border-radius: 50%; border: 1px solid #E8E6E0; background: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; }
.lkw-carousel-track { display: flex; gap: 12px; overflow-x: auto; padding: 0 20px 12px; scroll-behavior: smooth; scrollbar-width: none; }
.lkw-carousel-track::-webkit-scrollbar { display: none; }
/* Sidebar */
.lkw--sidebar .lkw-sb-head { padding: 16px 16px 8px; }
.lkw--sidebar .lkw-sb-list { padding: 0 8px; }
.lkw-sb-row { display: flex; gap: 10px; padding: 10px 8px; border-radius: 8px; cursor: pointer; transition: background 0.1s; }
.lkw-sb-row:hover { background: #F5F4F0; }
.lkw-sb-img { width: 44px; height: 56px; border-radius: 6px; flex-shrink: 0; display: flex; align-items: flex-end; overflow: hidden; }
.lkw-sb-img svg { width: 100%; height: 100%; }
.lkw-sb-text { flex: 1; min-width: 0; }
.lkw-sb-celeb { font-size: 10px; color: #C84B31; font-weight: 600; text-transform: uppercase; }
.lkw-sb-title { font-size: 12px; font-weight: 600; margin: 2px 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lkw-sb-meta { font-size: 11px; color: #6B6864; }
/* Modal overlay */
.lkw-modal-mask { position: fixed; inset: 0; background: rgba(0,0,0,0.55); display: flex; align-items: flex-start; justify-content: center; z-index: 99999; padding: 40px 16px; overflow-y: auto; }
.lkw-modal { background: #fff; border-radius: 14px; max-width: 480px; width: 100%; overflow: hidden; box-shadow: 0 20px 60px rgba(0,0,0,0.25); animation: lkw-modal-in 0.2s ease; }
@keyframes lkw-modal-in { from { opacity: 0; transform: scale(0.96) translateY(-8px); } to { opacity: 1; transform: none; } }
.lkw-modal-head { padding: 20px 20px 0; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.lkw-modal-title { font-size: 18px; font-weight: 700; margin: 0 0 4px; }
.lkw-modal-close { background: none; border: none; cursor: pointer; color: #6B6864; padding: 4px; border-radius: 6px; }
.lkw-modal-look-img { width: 100%; aspect-ratio: 4/3; display: flex; align-items: center; justify-content: center; }
.lkw-modal-products { padding: 16px 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.lkw-modal-product { border: 1px solid #E8E6E0; border-radius: 8px; padding: 10px; display: flex; flex-direction: column; gap: 6px; }
.lkw-modal-product-title { font-size: 12px; font-weight: 600; line-height: 1.3; }
.lkw-modal-product-price { font-size: 13px; font-weight: 700; color: #C84B31; }
.lkw-modal-product-btn { background: #C84B31; color: #fff; border: none; border-radius: 6px; padding: 7px 10px; font-size: 11px; font-weight: 600; cursor: pointer; text-align: center; transition: background 0.15s; }
.lkw-modal-product-btn:hover { background: #A83828; }
.lkw-modal-foot { padding: 12px 20px 20px; border-top: 1px solid #E8E6E0; }
.lkw-modal-disclosure { font-size: 10px; color: #A8A5A0; }
`;

function injectStyles() {
  if (document.getElementById('lkw-styles')) return;
  const style = document.createElement('style');
  style.id = 'lkw-styles';
  style.textContent = css;
  document.head.appendChild(style);
}

function shade(hex, pct) {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + pct * 2.55));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + pct * 2.55));
  const b = Math.min(255, Math.max(0, (num & 0xff) + pct * 2.55));
  return `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
}

const DISCLOSURE = 'This section contains affiliate links. We may earn a commission when you buy through these links.';

// ---- Event tracking ----
const eventQueue = [];
let flushTimer = null;
let siteKey = '';

function trackEvent(type, data = {}) {
  eventQueue.push({ type, siteKey, ...data, occurredAt: new Date().toISOString() });
  if (flushTimer) clearTimeout(flushTimer);
  flushTimer = setTimeout(flushEvents, 800);
}

function flushEvents() {
  if (!eventQueue.length) return;
  const batch = eventQueue.splice(0);
  fetch(`${API_BASE}/api/events/batch`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(batch),
    keepalive: true,
  }).catch(() => {});
}

window.addEventListener('beforeunload', flushEvents);

// ---- Visibility observer ----
const impressionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const { lookId, productId } = entry.target.dataset;
      trackEvent('VIEWABLE_IMPRESSION', { lookId, productId });
      impressionObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

// ---- DOM helpers ----
function el(tag, attrs = {}, ...children) {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') e.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
    else if (k.startsWith('on')) e.addEventListener(k.slice(2).toLowerCase(), v);
    else e.setAttribute(k, v);
  });
  children.forEach(c => c != null && e.append(typeof c === 'string' ? document.createTextNode(c) : c));
  return e;
}

// ---- Card renderer ----
function renderCard(look, size = 'md', config = {}) {
  const tone = look.tone || '#8B5E3C';
  const productCount = (look.products || []).length;

  const card = el('article', { class: `lkw-card lkw-card--${size}`, 'data-look-id': look.id });

  const img = el('div', { class: 'lkw-card-img', style: { background: `linear-gradient(135deg, ${tone}, ${shade(tone, -30)})` } });
  img.innerHTML = `
    <svg viewBox="0 0 100 140" class="lkw-card-fig" preserveAspectRatio="xMidYMax meet">
      <circle cx="50" cy="30" r="13" fill="rgba(0,0,0,0.16)"/>
      <path d="M22 80 c4-16 14-22 28-22 s24 6 28 22 l4 60 H18z" fill="rgba(0,0,0,0.20)"/>
    </svg>
    <div class="lkw-card-claim">
      <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6"/></svg>
      ${look.claim || 'Inspired by'}
    </div>
  `;

  const thumbs = el('div', { class: 'lkw-card-thumbs' });
  const shown = (look.products || []).slice(0, 4);
  shown.forEach((p, i) => {
    const thumb = el('div', { class: 'lkw-card-thumb', style: { background: shade(tone, -10 + i * 8) } });
    thumbs.appendChild(thumb);
  });
  if (productCount > 4) thumbs.appendChild(el('div', { class: 'lkw-card-thumb-more' }, `+${productCount - 4}`));

  const priceList = (look.products || []).map(p => p.price).filter(Boolean);
  const minPrice = priceList.length ? Math.min(...priceList) : 399;

  const cta = el('button', {
    class: 'lkw-card-cta',
    onClick: (e) => {
      e.stopPropagation();
      trackEvent('PRODUCT_CLICK', { lookId: look.id });
      openLookModal(look, config);
    }
  }, 'Shop the look');
  cta.innerHTML += ' <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 6 6 6-6 6"/></svg>';

  const body = el('div', { class: 'lkw-card-body' });
  body.appendChild(el('div', { class: 'lkw-card-celeb' }, look.celebrity?.name || look.celebrity || ''));
  body.appendChild(el('h4', { class: 'lkw-card-title' }, look.title));
  body.appendChild(thumbs);

  const foot = el('div', { class: 'lkw-card-foot' });
  foot.appendChild(el('div', { class: 'lkw-card-price' }, `from ₹${minPrice.toLocaleString('en-IN')}`));
  foot.appendChild(cta);
  body.appendChild(foot);

  card.appendChild(img);
  card.appendChild(body);

  // Track impression
  card.dataset.lookId = look.id;
  impressionObserver.observe(card);
  trackEvent('IMPRESSION', { lookId: look.id });

  return card;
}

// ---- Look modal ----
function openLookModal(look, config) {
  trackEvent('CARD_VIEW', { lookId: look.id });

  const tone = look.tone || '#8B5E3C';
  const mask = el('div', { class: 'lkw-modal-mask', onClick: (e) => { if (e.target === mask) mask.remove(); } });

  const modal = el('div', { class: 'lkw-modal' });

  const head = el('div', { class: 'lkw-modal-head' });
  const headText = el('div', {});
  headText.appendChild(el('div', { style: { fontSize: '11px', color: '#C84B31', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' } }, look.celebrity?.name || look.celebrity || ''));
  headText.appendChild(el('h3', { class: 'lkw-modal-title' }, look.title));
  const closeBtn = el('button', { class: 'lkw-modal-close', onClick: () => mask.remove() });
  closeBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 6-12 12M6 6l12 12"/></svg>';
  head.appendChild(headText);
  head.appendChild(closeBtn);

  const lookImg = el('div', { class: 'lkw-modal-look-img', style: { background: `linear-gradient(135deg, ${tone}, ${shade(tone, -30)})` } });
  lookImg.innerHTML = `<svg viewBox="0 0 120 160" width="120" height="160" preserveAspectRatio="xMidYMax meet">
    <circle cx="60" cy="36" r="18" fill="rgba(255,255,255,0.25)"/>
    <path d="M28 96c5-20 17-28 32-28s27 8 32 28l5 72H23z" fill="rgba(255,255,255,0.2)"/>
  </svg>`;

  const products = el('div', { class: 'lkw-modal-products' });
  (look.products || []).forEach(p => {
    const card = el('div', { class: 'lkw-modal-product' });
    card.appendChild(el('div', { class: 'lkw-modal-product-title' }, p.title));
    card.appendChild(el('div', { class: 'lkw-modal-product-price' }, `₹${(p.price || 999).toLocaleString('en-IN')}`));
    const btn = el('button', {
      class: 'lkw-modal-product-btn',
      onClick: () => {
        trackEvent('OUTBOUND_REDIRECT', { lookId: look.id, productId: p.id });
        flushEvents();
        window.open(p.affiliateUrl || p.productUrl || '#', '_blank', 'noopener');
      }
    }, 'Buy now →');
    card.appendChild(btn);
    products.appendChild(card);
  });

  const foot = el('div', { class: 'lkw-modal-foot' });
  foot.appendChild(el('div', { class: 'lkw-modal-disclosure' }, DISCLOSURE));

  modal.appendChild(head);
  modal.appendChild(lookImg);
  modal.appendChild(products);
  modal.appendChild(foot);
  mask.appendChild(modal);
  document.body.appendChild(mask);
}

// ---- Skeleton loading ----
function renderSkeleton(count = 4) {
  const grid = el('div', { class: 'lkw-grid-cards' });
  for (let i = 0; i < count; i++) {
    const card = el('div', { class: 'lkw-card lkw-card--md' });
    const img = el('div', { class: 'lkw-card-img lkw-skel', style: { aspectRatio: '3/4' } });
    const body = el('div', { class: 'lkw-card-body' });
    body.appendChild(el('div', { class: 'lkw-skel', style: { height: '10px', width: '40%', marginBottom: '8px', borderRadius: '4px' } }));
    body.appendChild(el('div', { class: 'lkw-skel', style: { height: '14px', width: '95%', marginBottom: '6px', borderRadius: '4px' } }));
    body.appendChild(el('div', { class: 'lkw-skel', style: { height: '14px', width: '70%', borderRadius: '4px' } }));
    card.appendChild(img);
    card.appendChild(body);
    grid.appendChild(card);
  }
  return grid;
}

// ---- Widget renderers ----
function renderGrid(container, looks, config) {
  const head = el('div', { class: 'lkw-head' });
  const headText = el('div', {});
  headText.appendChild(el('div', { class: 'lkw-eyebrow' }, 'Curated by lukstream'));
  headText.appendChild(el('h3', { class: 'lkw-h' }, config.title || 'Celebrity Style Picks'));
  if (config.subtitle) headText.appendChild(el('p', { class: 'lkw-sub' }, config.subtitle));
  head.appendChild(headText);
  container.appendChild(head);

  const grid = el('div', { class: 'lkw-grid-cards' });
  looks.forEach(look => grid.appendChild(renderCard(look, 'md', config)));
  container.appendChild(grid);
}

function renderCarousel(container, looks, config) {
  const head = el('div', { class: 'lkw-carousel-head' });
  const headText = el('div', {});
  headText.appendChild(el('div', { class: 'lkw-eyebrow' }, 'Curated by lukstream'));
  headText.appendChild(el('h3', { class: 'lkw-h' }, config.title || 'Celebrity Style Picks'));
  head.appendChild(headText);

  const track = el('div', { class: 'lkw-carousel-track' });
  let scrollPos = 0;
  const controls = el('div', { class: 'lkw-carousel-controls' });
  const prevBtn = el('button', { class: 'lkw-carousel-btn', onClick: () => { track.scrollBy({ left: -200, behavior: 'smooth' }) } });
  prevBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 6-6 6 6 6"/></svg>';
  const nextBtn = el('button', { class: 'lkw-carousel-btn', onClick: () => { track.scrollBy({ left: 200, behavior: 'smooth' }) } });
  nextBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg>';
  controls.appendChild(prevBtn);
  controls.appendChild(nextBtn);
  head.appendChild(controls);

  looks.forEach(look => track.appendChild(renderCard(look, 'sm', config)));
  container.appendChild(head);
  container.appendChild(track);
}

function renderSidebar(container, looks, config) {
  const head = el('div', { class: 'lkw-sb-head' });
  head.appendChild(el('div', { class: 'lkw-eyebrow' }, 'Shop'));
  head.appendChild(el('h3', { class: 'lkw-h', style: { fontSize: '18px' } }, config.title || 'Get the look'));
  container.appendChild(head);

  const list = el('div', { class: 'lkw-sb-list' });
  looks.forEach(look => {
    const tone = look.tone || '#8B5E3C';
    const row = el('div', { class: 'lkw-sb-row', onClick: () => openLookModal(look, config) });
    const imgEl = el('div', { class: 'lkw-sb-img', style: { background: `linear-gradient(135deg, ${tone}, ${shade(tone, -25)})` } });
    imgEl.innerHTML = `<svg viewBox="0 0 60 80" preserveAspectRatio="xMidYMax meet" style="width:100%;height:100%">
      <circle cx="30" cy="20" r="9" fill="rgba(0,0,0,0.2)"/>
      <path d="M12 50c2-10 9-14 18-14s16 4 18 14l3 36H9z" fill="rgba(0,0,0,0.22)"/>
    </svg>`;
    const text = el('div', { class: 'lkw-sb-text' });
    text.appendChild(el('div', { class: 'lkw-sb-celeb' }, look.celebrity?.name || look.celebrity || ''));
    text.appendChild(el('div', { class: 'lkw-sb-title' }, look.title));
    const priceList = (look.products || []).map(p => p.price).filter(Boolean);
    const minPrice = priceList.length ? Math.min(...priceList) : 399;
    text.appendChild(el('div', { class: 'lkw-sb-meta' }, `${(look.products || []).length} products · from ₹${minPrice.toLocaleString('en-IN')}`));
    row.appendChild(imgEl);
    row.appendChild(text);
    list.appendChild(row);
    trackEvent('IMPRESSION', { lookId: look.id });
  });
  container.appendChild(list);
}

function renderFooter(container, compact = false) {
  const foot = el('div', { class: `lkw-foot${compact ? ' is-compact' : ''}` });
  foot.appendChild(el('div', { class: 'lkw-disclosure' }, DISCLOSURE));
  const credit = el('div', { class: 'lkw-credit' });
  credit.appendChild(document.createTextNode('powered by '));
  credit.appendChild(el('span', { class: 'lkw-credit-brand' }, 'lukstream'));
  foot.appendChild(credit);
  container.appendChild(foot);
}

// ---- Main init ----
async function init(scriptEl) {
  siteKey = scriptEl.getAttribute('data-site-key') || '';
  if (!siteKey) { console.warn('Lukstream: data-site-key is required'); return; }

  const layout = scriptEl.getAttribute('data-layout') || 'grid';
  const theme = scriptEl.getAttribute('data-theme') || 'light';
  const limit = parseInt(scriptEl.getAttribute('data-limit') || '8', 10);
  const title = scriptEl.getAttribute('data-title') || '';
  const subtitle = scriptEl.getAttribute('data-subtitle') || '';

  const config = { siteKey, layout, theme, limit, title, subtitle };

  injectStyles();

  const container = el('div', { class: `lkw lkw--${theme} lkw--${layout}`, 'data-lkw': '1' });
  scriptEl.parentNode.insertBefore(container, scriptEl.nextSibling);

  // Show skeleton
  if (layout === 'grid') {
    container.appendChild(renderSkeleton(Math.min(limit, 4)));
  }

  try {
    trackEvent('WIDGET_LOADED');

    const [feedRes, cfgRes] = await Promise.all([
      fetch(`${API_BASE}/api/widget/feed?siteKey=${siteKey}&limit=${limit}`),
      fetch(`${API_BASE}/api/widget/config?siteKey=${siteKey}`),
    ]);

    if (!feedRes.ok) throw new Error('Feed unavailable');
    const { looks } = await feedRes.json();
    const widgetConfig = cfgRes.ok ? await cfgRes.json() : {};

    const merged = { ...config, ...widgetConfig, title: title || widgetConfig.title || 'Celebrity Style Picks' };

    // Clear skeleton
    container.innerHTML = '';

    if (!looks || looks.length === 0) {
      container.innerHTML = `<div class="lkw-empty">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" style="color:#A8A5A0"><path d="M4 9V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v4M4 9c0 7 4 11 8 11s8-4 8-11M4 9h16"/></svg>
        <div class="lkw-empty-title">No looks available right now</div>
        <div class="lkw-empty-body">We're curating fresh inspiration. Check back soon.</div>
      </div>`;
      return;
    }

    if (layout === 'grid') renderGrid(container, looks, merged);
    else if (layout === 'carousel') renderCarousel(container, looks, merged);
    else if (layout === 'sidebar') renderSidebar(container, looks, merged);
    else renderGrid(container, looks, merged);

    renderFooter(container, layout === 'sidebar');

  } catch (err) {
    container.innerHTML = `<div class="lkw-empty">
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" style="color:#991B1B"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg>
      <div class="lkw-empty-title">Couldn't load the feed</div>
      <div class="lkw-empty-body">Network error. The widget will retry automatically.</div>
    </div>`;
    setTimeout(() => init(scriptEl), 30000);
  }
}

// ---- Boot ----
(function() {
  const currentScript = document.currentScript || document.querySelector('script[data-site-key]');
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init(currentScript));
  } else {
    init(currentScript);
  }
})();
