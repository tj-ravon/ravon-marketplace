import './style.css';

const app = document.querySelector('#app');

const copy = {
  tg: {
    tagline: 'БОЗОРИ РАҚАМИИ ТОҶИКИСТОН',
    headline: 'Ҳама чиз барои зиндагии ҳаррӯза.',
    intro: 'Хӯрок, маҳсулот ва хизматрасонӣ — дар як таҷрибаи қулай.',
    customer: 'Барномаи муштарӣ',
    seller: 'Панели соҳибкор',
    courier: 'Барномаи курьер',
    admin: 'Панели Admin',
    explore: 'Дидани намуна',
    preview: 'Намоиши тарҳ',
    demo: 'Маълумоти намунавӣ · ба backend пайваст нест',
    categories: 'Категорияҳо',
    popular: 'Интихоби маъмул',
    restaurants: 'Тарабхонаҳо',
    shops: 'Мағозаҳо',
    orders: 'Фармоишҳо',
    revenue: 'Даромад',
    deliveries: 'Расониданҳо',
    complaints: 'Шикоятҳо',
    finance: 'Молия',
    proof: 'Тасдиқи расонидан',
    proofText: 'Акс + GPS + рамзи якдафъаинаи 4-рақама',
    notifications: 'Огоҳиномаҳо',
    chat: 'Чат ва занг',
    open: 'Кушодани намоиш',
    back: 'Бозгашт ба ҳамаи барномаҳо',
    status: 'Ҳолати фармоиш',
    pending: 'Дар интизорӣ',
    preparing: 'Омода мешавад',
    courierOnWay: 'Курьер дар роҳ',
    delivered: 'Расонида шуд',
    commission: 'Комиссияи RAVON',
    sellerShare: 'Ҳиссаи соҳибкор',
    deliveryFee: 'Ҳаққи расонидан',
    support: 'Дастгирӣ',
    note: 'Ин версия намоиши интерфейс аст. Барои истифодаи воқеӣ пайвасти Supabase, провайдери пардохт ва иҷозатҳои дастгоҳ лозиманд.'
  },
  ru: {
    tagline: 'ЦИФРОВОЙ МАРКЕТПЛЕЙС ТАДЖИКИСТАНА',
    headline: 'Всё необходимое на каждый день.',
    intro: 'Еда и товары — в одном удобном приложении.',
    customer: 'Приложение покупателя',
    seller: 'Панель продавца',
    courier: 'Приложение курьера',
    admin: 'Панель администратора',
    explore: 'Посмотреть демо',
    preview: 'Предпросмотр',
    demo: 'Демонстрационные данные · не подключено к backend',
    categories: 'Категории',
    popular: 'Популярное',
    restaurants: 'Рестораны',
    shops: 'Магазины',
    orders: 'Заказы',
    revenue: 'Выручка',
    deliveries: 'Доставки',
    complaints: 'Жалобы',
    finance: 'Финансы',
    proof: 'Подтверждение доставки',
    proofText: 'Фото + GPS + одноразовый код из 4 цифр',
    notifications: 'Уведомления',
    chat: 'Чат и звонок',
    open: 'Открыть демо',
    back: 'Назад ко всем приложениям',
    status: 'Статус заказа',
    pending: 'Ожидает',
    preparing: 'Готовится',
    courierOnWay: 'Курьер в пути',
    delivered: 'Доставлено',
    commission: 'Комиссия RAVON',
    sellerShare: 'Доля продавца',
    deliveryFee: 'Доставка',
    support: 'Поддержка',
    note: 'Это демонстрация интерфейса. Для реальной работы нужны Supabase, платёжный провайдер и разрешения устройства.'
  },
  en: {
    tagline: 'TAJIKISTAN’S DIGITAL MARKETPLACE',
    headline: 'Everything you need, every day.',
    intro: 'Food and shopping in one simple experience.',
    customer: 'Customer app',
    seller: 'Seller workspace',
    courier: 'Courier app',
    admin: 'Admin console',
    explore: 'Explore preview',
    preview: 'Interface preview',
    demo: 'Sample data · backend not connected',
    categories: 'Categories',
    popular: 'Popular picks',
    restaurants: 'Restaurants',
    shops: 'Shops',
    orders: 'Orders',
    revenue: 'Revenue',
    deliveries: 'Deliveries',
    complaints: 'Complaints',
    finance: 'Finance',
    proof: 'Delivery verification',
    proofText: 'Photo + GPS + one-time 4-digit code',
    notifications: 'Notifications',
    chat: 'Chat & call',
    open: 'Open preview',
    back: 'Back to all apps',
    status: 'Order status',
    pending: 'Pending',
    preparing: 'Preparing',
    courierOnWay: 'Courier on the way',
    delivered: 'Delivered',
    commission: 'RAVON commission',
    sellerShare: 'Seller share',
    deliveryFee: 'Delivery fee',
    support: 'Support',
    note: 'This is an interface preview. Live use requires Supabase, a payment provider and device permissions.'
  }
};

const apps = [
  { id: 'customer', icon: 'bag', tone: 'sand', name: 'customer', detail: 'Хӯрок ва маҳсулотро ҷустуҷӯ кунед', route: '/customer' },
  { id: 'seller', icon: 'store', tone: 'blue', name: 'seller', detail: 'Фармоишҳо ва мағозаи худро идора кунед', route: '/seller' },
  { id: 'courier', icon: 'bike', tone: 'mint', name: 'courier', detail: 'Расонидан ва тасдиқи супориш', route: '/courier' },
  { id: 'admin', icon: 'shield', tone: 'violet', name: 'admin', detail: 'Назорати амалиёт ва молия', route: '/admin' }
];

const icon = (name) => ({
  bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>',
  store: '<svg viewBox="0 0 24 24"><path d="M3 10h18l-1.5-6h-15L3 10Z"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></svg>',
  bike: '<svg viewBox="0 0 24 24"><circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="m6 17 4-8h4l4 8M9 13h7M10 6h3"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3Z"/><path d="m9 12 2 2 4-4"/></svg>'
}[name] || '');

let language = 'tg';
let activeApp = null;

function t(key) { return copy[language][key] || copy.tg[key] || key; }

function renderShell() {
  const current = activeApp ? apps.find(item => item.id === activeApp) : null;
  app.innerHTML = `
    <div class="site-shell">
      <header class="topbar">
        <a class="brand" href="#" data-home aria-label="RAVON home"><span class="brand-mark">R</span><span>RAVON</span></a>
        <div class="topbar-right">
          <span class="market-status"><i></i> BOKHTAR · TAJIKISTAN</span>
          <label class="language-select"><span class="sr-only">Language</span>
            <select id="language" aria-label="Language">
              <option value="tg" ${language === 'tg' ? 'selected' : ''}>Тоҷикӣ</option>
              <option value="ru" ${language === 'ru' ? 'selected' : ''}>Русский</option>
              <option value="en" ${language === 'en' ? 'selected' : ''}>English</option>
            </select>
          </label>
        </div>
      </header>
      ${current ? renderWorkspace(current) : renderLanding()}
      <footer class="footer"><span>© ${new Date().getFullYear()} RAVON Marketplace</span><span>Made for Tajikistan <b>◆</b></span></footer>
    </div>`;
  app.querySelector('#language').addEventListener('change', event => { language = event.target.value; renderShell(); });
  app.querySelectorAll('[data-home]').forEach(el => el.addEventListener('click', event => { event.preventDefault(); activeApp = null; renderShell(); }));
  app.querySelectorAll('[data-open]').forEach(el => el.addEventListener('click', () => { activeApp = el.dataset.open; renderShell(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
  app.querySelectorAll('[data-action]').forEach(el => el.addEventListener('click', () => {
    const message = el.dataset.action === 'call' ? 'Занг дар версияи намоишӣ фаъол нест.' : 'Ин амал дар версияи намоишӣ нишон дода мешавад; backend ҳанӯз пайваст нест.';
    const notice = app.querySelector('.toast');
    if (notice) { notice.textContent = message; notice.classList.add('show'); }
  }));
}

function renderLanding() {
  return `
    <main>
      <section class="hero-grid">
        <div class="hero-copy">
          <div class="eyebrow"><span class="eyebrow-line"></span>${t('tagline')}</div>
          <h1>${t('headline')}</h1>
          <p class="hero-intro">${t('intro')}</p>
          <div class="hero-actions"><a class="button button-gold" href="#applications">${t('explore')} <span>↗</span></a><span class="hero-caption">FOUR CONNECTED EXPERIENCES</span></div>
          <div class="hero-metrics"><div><strong>4</strong><span>АППЛИКАТСИЯ</span></div><div><strong>7%</strong><span>КОМИССИЯ</span></div><div><strong>10 <small>TJS</small></strong><span>РАСОНИДАН</span></div></div>
        </div>
        <div class="hero-art" aria-label="RAVON marketplace preview illustration">
          <div class="art-glow"></div><div class="art-card art-back"><span class="art-mini-label">RAVON MARKET</span><div class="art-food">✳</div><div class="art-lines"><i></i><i></i><i></i></div></div>
          <div class="art-card art-front"><div class="art-top"><span>GOOD FOOD</span><span>01 / 04</span></div><div class="art-bowl"><div class="bowl-inner"><span>R</span></div></div><div class="art-bottom"><strong>Fresh choices.</strong><span>Delivered with care.</span></div></div>
          <div class="floating-chip chip-top">✦ <span>LOCAL FIRST</span></div><div class="floating-chip chip-bottom"><span class="chip-dot"></span><span>Бохтар · Тоҷикистон</span></div>
        </div>
      </section>
      <section class="section-block" id="applications">
        <div class="section-heading"><div><div class="eyebrow">THE RAVON ECOSYSTEM</div><h2>Чор барномаи алоҳида.</h2><p>Ҳар нақш муҳити корӣ ва иҷозатҳои махсуси худро дорад.</p></div><span class="section-index">01 — 04</span></div>
        <div class="app-grid">
          ${apps.map((item, index) => `
            <article class="portal-card portal-${item.tone}">
              <div class="portal-top"><div class="portal-icon">${icon(item.icon)}</div><span class="portal-number">0${index + 1}</span></div>
              <div class="portal-content"><h3>${t(item.name)}</h3><p>${item.detail}</p></div>
              <button class="text-button" data-open="${item.id}">${t('open')} <span>↗</span></button>
            </article>`).join('')}
        </div>
      </section>
      <section class="feature-strip">
        <div><span class="feature-kicker">BUILT AROUND TRUST</span><h2>Фармоиш то дари хона — бо назорат.</h2></div>
        <div class="feature-points"><div><b>01</b><span>Пайгирии фармоиш</span></div><div><b>02</b><span>Акс ва GPS</span></div><div><b>03</b><span>Рамзи 4-рақама</span></div></div>
      </section>
      <section class="section-block rules-block">
        <div class="section-heading"><div><div class="eyebrow">TRANSPARENT BY DESIGN</div><h2>Қоидаҳои молиявӣ.</h2></div><span class="section-index">FINANCE</span></div>
        <div class="finance-grid">
          <div class="finance-card"><span>${t('sellerShare')}</span><strong>93<small>%</small></strong><p>Маблағи маҳсулот ба соҳибкор</p></div>
          <div class="finance-card finance-highlight"><span>${t('commission')}</span><strong>7<small>%</small></strong><p>Комиссияи платформа аз маҳсулот</p></div>
          <div class="finance-card"><span>${t('deliveryFee')}</span><strong>10<small> TJS</small></strong><p>Ҷудо аз ҳисоби комиссия</p></div>
        </div>
      </section>
      <div class="preview-note"><span>i</span><p>${t('note')}</p></div>
    </main>`;
}

function renderWorkspace(item) {
  const isCustomer = item.id === 'customer';
  const isSeller = item.id === 'seller';
  const isCourier = item.id === 'courier';
  const heading = t(item.name);
  return `
    <main class="workspace">
      <div class="workspace-heading"><button class="back-button" data-home>← ${t('back')}</button><span class="demo-pill"><i></i>${t('preview')}</span></div>
      <div class="workspace-title"><div><div class="eyebrow">RAVON / ${item.id.toUpperCase()}</div><h1>${heading}</h1><p>${t('demo')}</p></div><div class="profile-dot">${item.id[0].toUpperCase()}</div></div>
      ${isCustomer ? customerView() : isSeller ? sellerView() : isCourier ? courierView() : adminView()}
      <div class="toast" role="status" aria-live="polite"></div>
      <div class="preview-note"><span>i</span><p>${t('note')}</p></div>
    </main>`;
}

function customerView() {
  return `
    <div class="customer-layout">
      <section class="customer-main">
        <div class="search-box"><span>⌕</span><span>Ҷустуҷӯи хӯрок, маҳсулот ва мағозаҳо...</span><kbd>⌘ K</kbd></div>
        <div class="customer-banner"><div><span class="banner-kicker">RAVON · LOCAL FAVORITES</span><h2>Маззаҳои дӯстдоштаи<br>шаҳри ту.</h2><p>Интихоб кун. Фармоиш деҳ. Мо мерасонем.</p><button class="button button-light" data-action="demo">Дидани пешниҳодҳо ↗</button></div><div class="banner-orbit">R</div></div>
        <div class="subsection-title"><div><h3>${t('categories')}</h3><span>Ҳамаи гурӯҳҳо</span></div></div>
        <div class="category-row"><div><b>🍽</b><span>Тарабхона</span></div><div><b>☕</b><span>Қаҳвахона</span></div><div><b>🥡</b><span>Фастфуд</span></div><div><b>🛒</b><span>Мағоза</span></div></div>
        <div class="subsection-title"><div><h3>${t('popular')}</h3><span>Дар наздикии ту</span></div></div>
        <div class="product-row"><div class="product-card"><div class="product-visual food-one">✳</div><strong>Пиццаи махсус</strong><span>Аз 45 TJS · Намуна</span></div><div class="product-card"><div class="product-visual food-two">◒</div><strong>Бургери классикӣ</strong><span>Аз 32 TJS · Намуна</span></div><div class="product-card"><div class="product-visual food-three">❋</div><strong>Сабади маҳсулот</strong><span>Аз 60 TJS · Намуна</span></div></div>
      </section>
      <aside class="side-panel"><div class="panel-heading"><span>${t('status')}</span><b class="live-dot">● DEMO</b></div><div class="order-number">#RV-2048 <span>Намуна</span></div><div class="order-steps"><div class="step done"><i>✓</i><span>Фармоиш қабул шуд</span></div><div class="step done"><i>✓</i><span>${t('preparing')}</span></div><div class="step active"><i>3</i><span>${t('courierOnWay')}</span></div><div class="step"><i>4</i><span>${t('delivered')}</span></div></div><div class="map-placeholder"><div class="map-roads"></div><span class="map-pin">⌖</span><span class="map-label">BOKHTAR</span></div><button class="button button-dark full" data-action="demo">Тафсилоти фармоиш</button></aside>
    </div>`;
}

function sellerView() {
  return `
    <div class="dashboard-grid">
      <section class="dashboard-main">
        <div class="stat-grid"><div class="stat-card"><span>${t('orders')}</span><strong>24</strong><small class="up">+12% · намуна</small></div><div class="stat-card"><span>${t('revenue')}</span><strong>1 840 <small>TJS</small></strong><small>93% ҳиссаи соҳибкор</small></div><div class="stat-card"><span>Маҳсулот</span><strong>58</strong><small>6 маҳсулот каммонда</small></div></div>
        <div class="panel-card"><div class="panel-heading"><h3>Фармоишҳои нав</h3><span class="soft-tag">НАМУНА</span></div><div class="table-row"><b>#RV-2048</b><span>2 маҳсулот · 95 TJS</span><em class="status-tag status-new">Нав</em><button data-action="demo">Дидан</button></div><div class="table-row"><b>#RV-2047</b><span>3 маҳсулот · 140 TJS</span><em class="status-tag status-prep">Омода мешавад</em><button data-action="demo">Дидан</button></div><div class="table-row"><b>#RV-2046</b><span>1 маҳсулот · 45 TJS</span><em class="status-tag status-done">Анҷом ёфт</em><button data-action="demo">Дидан</button></div></div>
      </section>
      <aside class="side-panel"><div class="panel-heading"><span>Ҳисоббаробаркунӣ</span><span class="soft-tag">ҚОИДАИ RAVON</span></div><div class="payout-number">93<small>%</small></div><p class="muted">Ҳиссаи соҳибкор аз арзиши маҳсулот</p><div class="payout-line"><span>Комиссияи RAVON</span><b>7%</b></div><div class="payout-line"><span>Расонидан</span><b>10 TJS</b></div><div class="payout-info">Маблағ пас аз тасдиқи расонидани фармоиш дастрас мешавад, вобаста ба муҳлати провайдер.</div><button class="button button-dark full" data-action="demo">Ҳисоботи молиявӣ</button></aside>
    </div>`;
}

function courierView() {
  return `
    <div class="dashboard-grid courier-grid">
      <section class="dashboard-main">
        <div class="courier-callout"><span class="banner-kicker">DELIVERY TASK · DEMO</span><h2>Фармоиши нав барои расонидан.</h2><p>Нуқтаи гирифтани фармоиш: маркази Бохтар</p><div class="courier-route"><span>МАГАЗИН</span><i></i><span>МУШТАРӢ</span></div><button class="button button-gold" data-action="demo">Қабул кардани намуна</button></div>
        <div class="panel-card"><div class="panel-heading"><h3>${t('proof')}</h3><span class="soft-tag">3 ҚАДАМ</span></div><div class="proof-list"><div><b>01</b><span>Акс аз фармоиши супоридашуда</span><i>PHOTO</i></div><div><b>02</b><span>Сабти GPS, сана ва вақт</span><i>LOCATION</i></div><div><b>03</b><span>Ворид кардани рамзи 4-рақамаи муштарӣ</span><i>OTP</i></div></div><p class="muted small">Бе далелҳои зарурӣ фармоиш ба анҷом расонида намешавад. Истисноҳо танҳо бо санҷиши Admin.</p></div>
      </section>
      <aside class="side-panel"><div class="panel-heading"><span>Харитаи масир</span><b class="live-dot">● GPS DEMO</b></div><div class="map-placeholder map-large"><div class="map-roads"></div><span class="map-pin">⌖</span><span class="map-label">BOKHTAR ROUTE</span></div><div class="payout-line"><span>Фармоиши таъиншуда</span><b>#RV-2048</b></div><div class="payout-line"><span>Масофа</span><b>— км</b></div><button class="button button-dark full" data-action="demo">Кушодани масир</button></aside>
    </div>`;
}

function adminView() {
  return `
    <div class="dashboard-grid">
      <section class="dashboard-main">
        <div class="stat-grid admin-stats"><div class="stat-card"><span>${t('orders')}</span><strong>1 284</strong><small>Маълумоти намунавӣ</small></div><div class="stat-card"><span>${t('revenue')}</span><strong>48.2k <small>TJS</small></strong><small>Маълумоти намунавӣ</small></div><div class="stat-card"><span>${t('complaints')}</span><strong>07</strong><small class="attention">Талаботи тафтиш</small></div></div>
        <div class="panel-card"><div class="panel-heading"><h3>Назорати амалиёт</h3><span class="soft-tag">ADMIN</span></div><div class="admin-menu"><button data-action="demo"><span>◷</span>Фармоишҳо<small>→</small></button><button data-action="demo"><span>♧</span>Соҳибкорон ва курьерҳо<small>→</small></button><button data-action="demo"><span>⚑</span>Шикоятҳо ва баҳсҳо<small>→</small></button><button data-action="demo"><span>▤</span>Молия ва баргардонидан<small>→</small></button><button data-action="demo"><span>⌘</span>Сабти амалиётҳо<small>→</small></button></div></div>
      </section>
      <aside class="side-panel"><div class="panel-heading"><span>Қоидаҳои муҳофизат</span><span class="soft-tag">SECURITY</span></div><div class="security-item"><b>01</b><div><strong>Тақсимоти пардохт</strong><p>93% соҳибкор · 7% RAVON</p></div></div><div class="security-item"><b>02</b><div><strong>Тасдиқи расонидан</strong><p>Акс + GPS + OTP</p></div></div><div class="security-item"><b>03</b><div><strong>Баргардонидани маблағ</strong><p>Санҷиш ва сабти ҳар амалиёт</p></div></div><button class="button button-dark full" data-action="demo">Кушодани сабти амалиётҳо</button></aside>
    </div>`;
}

renderShell();
