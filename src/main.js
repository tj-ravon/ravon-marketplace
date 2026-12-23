
import './style.css';

const app = document.querySelector('#app');

const applications = [
  {
    name: 'Customer App',
    description: 'Discover products and shops',
    icon: '🛍️',
    path: '/customer'
  },
  {
    name: 'Seller / Partner',
    description: 'Manage your store and orders',
    icon: '🏪',
    path: '/seller'
  },
  {
    name: 'Admin Dashboard',
    description: 'Manage the RAVON platform',
    icon: '📊',
    path: '/admin'
  },
  {
    name: 'Courier App',
    description: 'Manage deliveries and routes',
    icon: '🚚',
    path: '/courier'
  }
];

function renderApp() {
  app.innerHTML = `
    <main class="container">
      <header class="header">
        <div class="brand">RAVON<span>.</span></div>
        <div class="subtitle">MARKETPLACE</div>
      </header>

      <section class="hero">
        <p class="eyebrow">WELCOME TO RAVON</p>
        <h1>One Platform.<br>Four Powerful Apps.</h1>
        <p class="description">
          A new generation of multi-vendor marketplace.
        </p>
      </section>

      <section class="applications">
        <h2>Choose your application</h2>
        <div class="app-grid">
          ${applications.map(item => `
            <article class="app-card">
              <div class="app-icon">${item.icon}</div>
              <h3>${item.name}</h3>
              <p>${item.description}</p>
              <a href="${item.path}" class="app-link">
                Open application →
              </a>
            </article>
          `).join('')}
        </div>
      </section>

      <footer>
        © ${new Date().getFullYear()} RAVON Marketplace
      </footer>
    </main>
  `;
}

renderApp();
