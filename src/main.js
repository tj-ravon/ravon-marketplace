import './style.css';
import { translations } from './i18n/translations.js';

const appIds = ['customer', 'seller', 'admin', 'courier'];
const appMeta = {
  customer: { icon:'bag', theme:'customer' },
  seller: { icon:'store', theme:'seller' },
  admin: { icon:'shield', theme:'admin' },
  courier: { icon:'route', theme:'courier' }
};
const icons = {
  bag:'<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  store:'<path d="M3 10h18l-1.5-6h-15L3 10Z"/><path d="M5 10v10h14V10M9 20v-6h6v6"/>',
  shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h2a4 4 0 0 0 4-4V9a4 4 0 0 1 4-4"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>'
};
function icon(name, extra='') {
  return `<svg class="icon ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
}
function getLanguage() {
  try {
    const saved = localStorage.getItem('ravon-language');
    return translations[saved] ? saved : 'tg';
  } catch { return 'tg'; }
}
let language = getLanguage();
function t() { return translations[language]; }
function currentRoute() {
  const part = window.location.pathname.split('/').filter(Boolean)[0];
  return appIds.includes(part) ? part : 'home';
}
function languagePicker() {
  return `<label class="language-picker" aria-label="Language">${icon('globe')}<select id="language-select" aria-label="Select language"><option value="tg" ${language==='tg'?'selected':''}>Тоҷикӣ</option><option value="ru" ${language==='ru'?'selected':''}>Русский</option><option value="en" ${language==='en'?'selected':''}>English</option></select></label>`;
}
function brand() {
  return `<a class="brand" href="/" aria-label="RAVON — home"><span class="brand-mark">R</span><span>RAVON<span class="brand-dot">.</span></span></a>`;
}
function footer(label) {
  return `<footer class="footer">${brand()}<span>${label}</span><span>© 2026 RAVON</span></footer>`;
}
function renderHome() {
  const tr = t();
  const cards = appIds.map((id, index) => {
    const app = tr[id], meta = appMeta[id];
    return `<a class="app-card ${meta.theme}" href="/${id}" aria-label="${tr.open}: ${app.name}">
      <div class="card-top"><span class="app-icon">${icon(meta.icon)}</span><span class="card-index">0${index+1}</span></div>
      <div class="card-copy"><span class="eyebrow">${app.eyebrow}</span><h2>${app.name}</h2><p>${app.description}</p></div>
      <span class="card-link">${tr.open} ${icon('arrow')}</span>
    </a>`;
  }).join('');
  document.querySelector('#app').innerHTML = `
    <div class="site-shell"><header class="topbar">${brand()}<div class="topbar-meta"><span class="live-dot"></span><span>${tr.platform}</span>${languagePicker()}</div></header>
      <main><section class="hero"><div class="hero-content"><span class="hero-kicker"><span></span>${tr.market}</span>
        <h1>${tr.heroA}<br/><em>${tr.heroB}</em></h1><p class="hero-description">${tr.heroText}</p>
        <div class="hero-foot"><span class="hero-line"></span><span>${tr.heroFoot}</span></div></div>
        <div class="hero-art" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="art-core"><span>R</span><small>RAVON</small></div><span class="art-node node-one">SHOP</span><span class="art-node node-two">SELL</span><span class="art-node node-three">MOVE</span><div class="art-caption">CONNECTED<br/>COMMERCE</div></div>
      </section><section class="apps-section"><div class="section-heading"><div><span class="section-kicker">${tr.ecosystem}</span><h2>${tr.choose}</h2></div><span class="section-note">${tr.four}</span></div><div class="app-grid">${cards}</div></section></main>
      ${footer(tr.footer)}</div>`;
}
function renderApp(id) {
  const tr = t(), app = tr[id], meta = appMeta[id];
  document.querySelector('#app').innerHTML = `
    <div class="site-shell app-shell ${meta.theme}"><header class="topbar">${brand()}<div class="topbar-meta"><a class="back-link" href="/">← ${tr.apps}</a>${languagePicker()}</div></header>
      <main class="workspace"><div class="workspace-icon">${icon(meta.icon)}</div><span class="section-kicker">${app.eyebrow}</span>
        <h1>${app.title}</h1><p class="workspace-description">${app.description}</p>
        <h2 class="feature-heading">${tr.features}</h2><div class="feature-list">${app.features.map(item=>`<div class="feature-item"><span class="feature-check">✓</span>${item}</div>`).join('')}</div>
        <div class="setup-notice"><span class="notice-icon">${icon('lock')}</span><div><strong>${tr.setupTitle}</strong><p>${tr.setupText}</p></div></div>
        <a class="back-home" href="/">${tr.back} ${icon('arrow')}</a></main>${footer(app.name)}</div>`;
}
function render() {
  const route = currentRoute();
  if (route === 'home') renderHome(); else renderApp(route);
}
document.addEventListener('change', (event) => {
  if (event.target?.id !== 'language-select') return;
  const next = event.target.value;
  if (!translations[next]) return;
  language = next;
  try { localStorage.setItem('ravon-language', language); } catch { /* storage may be unavailable */ }
  render();
});
render();
window.addEventListener('popstate', render);
