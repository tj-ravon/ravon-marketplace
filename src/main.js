import './style.css';

const apps = {
  customer: {
    name: 'Customer',
    title: 'Хариди осон. Интихоби зиёд.',
    description: 'Маҳсулоти дӯстдоштаатонро аз мағозаҳои гуногун пайдо кунед ва фармоишҳои худро дар як ҷой идора намоед.',
    eyebrow: 'БАРОИ ХАРИДОРОН',
    theme: 'customer',
    icon: 'bag',
    features: ['Ҷустуҷӯ ва кашфи маҳсулот', 'Сабади ягона ва фармоишҳо', 'Пайгирии расонидан'],
    action: 'Воридшавии харидор',
  },
  seller: {
    name: 'Seller / Partner',
    title: 'Тиҷорати худро рушд диҳед.',
    description: 'Мағозаи худро идора кунед, маҳсулотро нашр намоед ва фармоишҳоро аз як панели корӣ қабул кунед.',
    eyebrow: 'БАРОИ ФУРӮШАНДАГОН',
    theme: 'seller',
    icon: 'store',
    features: ['Идоракунии мағоза ва каталог', 'Фармоишҳо ва захираҳо', 'Таҳлил ва ҳисобот'],
    action: 'Воридшавии фурӯшанда',
  },
  admin: {
    name: 'Admin',
    title: 'Назорати мутамаркази платформа.',
    description: 'Идоракунии фурӯшандагон, истифодабарандагон, категорияҳо ва фаъолияти умумии marketplace.',
    eyebrow: 'ИДОРАКУНИИ ПЛАТФОРМА',
    theme: 'admin',
    icon: 'shield',
    features: ['Идоракунии истифодабарандагон', 'Модератсияи мағозаҳо ва маҳсулот', 'Назорати амалиёт ва танзимот'],
    action: 'Воридшавии администратор',
  },
  courier: {
    name: 'Courier',
    title: 'Расонидани дақиқ ва саривақтӣ.',
    description: 'Супоришҳои расониданро қабул кунед, масирро бинед ва ҳолати ҳар фармоишро навсозӣ намоед.',
    eyebrow: 'БАРОИ КУРЬЕРҲО',
    theme: 'courier',
    icon: 'route',
    features: ['Супоришҳои вобасташуда', 'Маълумоти нуқтаи қабул ва расонидан', 'Навсозии ҳолати расонидан'],
    action: 'Воридшавии курьер',
  },
};

const icons = {
  bag: '<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  store: '<path d="M3 10h18l-1.5-6h-15L3 10Z"/><path d="M5 10v10h14V10M9 20v-6h6v6"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h2a4 4 0 0 0 4-4V9a4 4 0 0 1 4-4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
};

function icon(name, className = '') {
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
}

function currentRoute() {
  const part = window.location.pathname.split('/').filter(Boolean)[0];
  return apps[part] ? part : 'home';
}

function renderHome() {
  const cards = Object.entries(apps).map(([key, app], index) => `
    <a class="app-card ${app.theme}" href="/${key}" aria-label="Кушодани ${app.name}">
      <div class="card-top">
        <span class="app-icon">${icon(app.icon)}</span>
        <span class="card-index">0${index + 1}</span>
      </div>
      <div class="card-copy">
        <span class="eyebrow">${app.eyebrow}</span>
        <h2>${app.name}</h2>
        <p>${app.description}</p>
      </div>
      <span class="card-link">Кушодан ${icon('arrow')}</span>
    </a>
  `).join('');

  document.querySelector('#app').innerHTML = `
    <div class="site-shell">
      <header class="topbar">
        <a class="brand" href="/" aria-label="RAVON — саҳифаи асосӣ"><span class="brand-mark">R</span><span>RAVON<span class="brand-dot">.</span></span></a>
        <div class="topbar-meta"><span class="live-dot"></span><span>ПЛАТФОРМАИ ЯГОНА</span><span class="language-chip">${icon('globe')} TG</span></div>
      </header>
      <main>
        <section class="hero">
          <div class="hero-content">
            <span class="hero-kicker"><span></span> MARKETPLACE · TAJIKISTAN</span>
            <h1>Ҳама чиз<br/>дар <em>як ҷо.</em></h1>
            <p class="hero-description">Платформаи ягона барои харидорон, фурӯшандагон ва дастаи расонидан. Содда, боэътимод ва барои рушд сохта шудааст.</p>
            <div class="hero-foot"><span class="hero-line"></span><span>ЯК ПЛАТФОРМА. ЧОР ТАҶРИБА.</span></div>
          </div>
          <div class="hero-art" aria-hidden="true">
            <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
            <div class="art-core"><span>R</span><small>RAVON</small></div>
            <span class="art-node node-one">SHOP</span><span class="art-node node-two">SELL</span><span class="art-node node-three">MOVE</span>
            <div class="art-caption">CONNECTED<br/>COMMERCE</div>
          </div>
        </section>
        <section class="apps-section">
          <div class="section-heading"><div><span class="section-kicker">ЭКОСИСТЕМАИ RAVON</span><h2>Аз куҷо оғоз мекунем?</h2></div><span class="section-note">ЧОР БАРНОМАИ МАХСУС</span></div>
          <div class="app-grid">${cards}</div>
        </section>
      </main>
      <footer class="footer"><a class="brand footer-brand" href="/"><span class="brand-mark">R</span><span>RAVON<span class="brand-dot">.</span></span></a><span>Marketplace ecosystem</span><span>© 2026 RAVON</span></footer>
    </div>`;
}

function renderApp(key) {
  const app = apps[key];
  document.querySelector('#app').innerHTML = `
    <div class="site-shell app-shell ${app.theme}">
      <header class="topbar"><a class="brand" href="/"><span class="brand-mark">R</span><span>RAVON<span class="brand-dot">.</span></span></a><a class="back-link" href="/">← Ҳамаи барномаҳо</a></header>
      <main class="workspace">
        <div class="workspace-icon">${icon(app.icon)}</div>
        <span class="section-kicker">${app.eyebrow}</span>
        <h1>${app.title}</h1>
        <p class="workspace-description">${app.description}</p>
        <div class="feature-list">${app.features.map((item) => `<div class="feature-item"><span class="feature-check">✓</span>${item}</div>`).join('')}</div>
        <div class="setup-notice">
          <span class="notice-icon">${icon('lock')}</span>
          <div><strong>Пайвастшавии амн дар марҳилаи омодасозӣ</strong><p>Барои фаъол кардани воридшавӣ ва маълумоти воқеӣ, лоиҳаи нави Supabase бояд пайваст карда шавад. То он вақт маълумоти сохта ё воридшавии қалбакӣ истифода намешавад.</p></div>
        </div>
        <a class="back-home" href="/">Бозгашт ба интихоби барномаҳо ${icon('arrow')}</a>
      </main>
      <footer class="footer"><a class="brand footer-brand" href="/"><span class="brand-mark">R</span><span>RAVON<span class="brand-dot">.</span></span></a><span>${app.name} · Foundation</span><span>© 2026 RAVON</span></footer>
    </div>`;
}

function render() {
  const route = currentRoute();
  if (route === 'home') renderHome();
  else renderApp(route);
}

render();
window.addEventListener('popstate', render);
