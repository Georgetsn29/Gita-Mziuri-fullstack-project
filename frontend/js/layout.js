import { locations, isOpen } from './data/locations.js';
import { getTotals, getOrderType } from './cart.js';
import { root, icon, formatPrice, openOverlay, closeOverlay } from './utils.js';
import { openCart } from './cartDrawer.js';

const currentPage = document.body.dataset.page;

const pages = [
  { page: 'home', href: 'index.html', text: 'Home', icon: 'home' },
  { page: 'menu', href: 'pages/menu.html', text: 'Menu', icon: 'bag' },
  { page: 'kitchen', href: 'pages/ourKitchen.html', text: 'Our kitchen', icon: 'info' },
  { page: 'locations', href: 'pages/location.html', text: 'Locations', icon: 'store' },
  { page: 'contact', href: 'pages/contact.html', text: 'Contact', icon: 'message' },
];

const logo = 'BUN <span class="header-logoAmp">&amp;</span> PATTY';

const navLinks = pages
  .map((link) => {
    const active = link.page === currentPage;
    return `
      <a href="${root + link.href}" class="header-navLink">
        ${link.text}
        ${active ? '<span class="header-navUnderline"></span>' : ''}
      </a>`;
  })
  .join('');

const phoneLeftButton =
  currentPage === 'checkout' || currentPage === 'error'
    ? `<a href="${root}pages/menu.html" class="header-appBarIconBtn" aria-label="Back">${icon('back', 22)}</a>`
    : `<button type="button" class="header-appBarIconBtn" data-open-menu aria-label="Open menu">${icon('menu', 22)}</button>`;

const tabs = [
  { page: 'home', href: 'index.html', text: 'Home', icon: 'home' },
  { page: 'menu', href: 'pages/menu.html', text: 'Menu', icon: 'burger' },
  { page: 'contact', href: 'pages/contact.html', text: 'Contact', icon: 'message' },
  { page: 'locations', href: 'pages/location.html', text: 'Kitchens', icon: 'pin' },
];

document.getElementById('site-header').outerHTML = `
  <div class="header-announcementBar">
    <span class="header-openStatus" id="open-status"></span>
    <span class="header-announcementMuted">Pickup or delivery, ready in about 20 minutes</span>
  </div>

  <header class="header-header" id="header">
    <!-- phones -->
    <div class="header-appBar">
      ${phoneLeftButton}
      <a href="${root}index.html" class="header-appBarLogo">${logo}</a>
      <button type="button" class="header-appBarIconBtn" data-open-cart aria-label="Cart">
        ${icon('bag', 22)}
        <span class="header-appBarBadge" id="cart-badge" hidden></span>
      </button>
    </div>

    <!-- tablets and computers -->
    <div class="header-inner">
      <a href="${root}index.html" class="header-logoButton">
        <span class="header-logoText">${logo}</span>
        <span class="header-logoTagline">Smash burger bar<br>Tbilisi</span>
      </a>

      <nav class="header-navCenter">${navLinks}</nav>

      <div class="header-actionsRight">
        <button type="button" class="header-cartButton" data-open-cart>
          ${icon('bag', 22)}
          <span class="header-cartLabel">Cart</span>
          <span class="header-cartBadge" id="cart-count">0</span>
        </button>
        <a href="${root}pages/login.html" class="header-loginLink ${currentPage === 'login' || currentPage === 'register' ? 'header-loginActive' : ''}" aria-label="Log in">${icon('login', 22)}</a>
        <a href="${root}pages/menu.html" class="header-orderButton">Order now ${icon('arrow')}</a>
        <button type="button" class="header-menuToggle" data-open-menu aria-label="Open menu">${icon('menu', 22)}</button>
      </div>
    </div>
  </header>

  <!-- phone bottom tabs -->
  <nav class="header-bottomNav ${currentPage === 'checkout' ? 'header-bottomNavHidden' : ''}">
    ${tabs
      .map(
        (tab) => `
        <a href="${root + tab.href}" class="header-tab ${tab.page === currentPage ? 'header-tabActive' : ''}">
          ${icon(tab.icon, 24)}
          <span class="header-tabLabel">${tab.text}</span>
        </a>`
      )
      .join('')}
  </nav>

  <!-- phone "View order" bar -->
  <button type="button" class="header-cartBar" id="cart-bar" data-open-cart hidden>
    <span class="header-cartBarInfo">
      <span class="header-cartBarMeta" id="cart-bar-meta"></span>
      <span class="header-cartBarTotal" id="cart-bar-total"></span>
    </span>
    <span class="header-cartBarCta">View order →</span>
  </button>
`;

const footerLink = (href, text) => `<a href="${href}">${text}</a>`;

document.getElementById('site-footer').outerHTML = `
  <footer class="footer-footer">
    <div class="footer-top">
      <div class="footer-cta">
        <h2 class="footer-ctaTitle">Hungry?<br>Order ahead<span class="footer-dot">.</span></h2>
        <div class="footer-ctaButtons">
          <a href="${root}pages/menu.html" class="footer-btnRed">Order for pickup ${icon('arrow', 20)}</a>
          <a href="${root}pages/location.html" class="footer-btnOutline">Find a kitchen ${icon('arrow', 20)}</a>
        </div>
      </div>

      <div class="footer-columns">
        <div class="footer-col">
          <span class="footer-colLabel">Visit</span>
          ${locations.map((location) => footerLink(root + 'pages/location.html', location.name)).join('')}
        </div>
        <div class="footer-col">
          <span class="footer-colLabel">Menu</span>
          ${['Burgers', 'Side Dishes', 'Desserts', 'Drinks'].map((name) => footerLink(root + 'pages/menu.html', name)).join('')}
        </div>
        <div class="footer-col">
          <span class="footer-colLabel">Contact</span>
          ${footerLink('mailto:hello@bunandpatty.ge', 'hello@bunandpatty.ge')}
          ${footerLink('mailto:events@bunandpatty.ge', 'events@bunandpatty.ge')}
          ${footerLink('tel:+995322550194', '+995 32 255 0194')}
        </div>
        <div class="footer-col">
          <span class="footer-colLabel">Follow</span>
          ${footerLink('https://instagram.com', 'Instagram')}
          ${footerLink(root + 'pages/contact.html', 'Newsletter')}
        </div>
      </div>
    </div>

    <div class="footer-wordmark" aria-hidden="true">BUN <span class="footer-amp">&amp;</span> PATTY</div>

    <div class="footer-bottom">
      <span>© 2026 BUN &amp; PATTY BURGER BAR · INDEPENDENT TBILISI KITCHEN · BUILT BY
        <a href="https://github.com/Georgetsn29" target="_blank" rel="noopener noreferrer">Giorgi</a></span>
      <span>Prices in Georgian lari</span>
    </div>
  </footer>
`;

document.body.insertAdjacentHTML(
  'beforeend',
  `
  <div class="drawer-overlayRoot" id="menu-drawer" hidden>
    <div class="drawer-backdrop" data-close-menu></div>
    <aside class="drawer-drawer">
      <div class="drawer-topRow">
        <span class="drawer-dragHandle"></span>
        <div class="drawer-topInner">
          <a href="${root}index.html" class="drawer-logoBtn">
            <span class="drawer-logoText">BUN <span class="drawer-logoAmp">&amp;</span> PATTY</span>
          </a>
          <button type="button" class="drawer-closeBtn" data-close-menu aria-label="Close menu">${icon('close', 20)}</button>
        </div>
      </div>

      <div class="drawer-scrollContent">
        <nav>
        <ul class="drawer-linkList">
          ${pages
            .map(
              (link) => `
              <li>
                <a href="${root + link.href}" class="drawer-linkRow ${link.page === currentPage ? 'drawer-linkActive' : ''}">
                  ${icon(link.icon, 18, 'drawer-linkIcon')}
                  <span>${link.text}</span>
                  ${icon('chevron', 16, 'drawer-linkChevron')}
                </a>
              </li>`
            )
            .join('')}
        </ul>
        </nav>

        <a href="${root}pages/menu.html" class="drawer-orderNowBtn">
          ${icon('bag')} Order now <span class="drawer-orderNowSub">~20 min</span>
        </a>

        <section class="drawer-section">
          <h2 class="drawer-sectionTitle">Our kitchens</h2>
          <ul class="drawer-kitchenList" id="drawer-kitchens"></ul>
        </section>

        <div class="drawer-quickRow">
          <a href="tel:+995322550194" class="drawer-quickBtn">${icon('phone', 16)} Call</a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="drawer-quickBtn">${icon('instagram', 16)} Instagram</a>
        </div>
      </div>
    </aside>
  </div>
`
);

const menuDrawer = document.getElementById('menu-drawer');

function renderDrawerKitchens() {
  document.getElementById('drawer-kitchens').innerHTML = locations
    .map((location) => {
      const open = isOpen(location);
      return `
        <li>
          <a href="${root}pages/location.html" class="drawer-kitchenRow">
            <span class="drawer-kitchenInfo">
              <span class="drawer-kitchenName">${location.name}</span>
              <span class="drawer-kitchenMeta">${location.address} · Mon–Thu ${location.hoursWeekday}</span>
            </span>
            <span class="drawer-status ${open ? 'drawer-statusOpen' : 'drawer-statusClosed'}">
              <span class="drawer-statusDot"></span>${open ? 'Open' : 'Closed'}
            </span>
          </a>
        </li>`;
    })
    .join('');
}

document.querySelectorAll('[data-open-menu]').forEach((button) => {
  button.addEventListener('click', () => {
    renderDrawerKitchens();
    openOverlay(menuDrawer);
  });
});

document.querySelectorAll('[data-close-menu]').forEach((button) => {
  button.addEventListener('click', () => closeOverlay(menuDrawer));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !menuDrawer.hidden) closeOverlay(menuDrawer);
});

document.querySelectorAll('[data-open-cart]').forEach((button) => {
  button.addEventListener('click', openCart);
});

function renderCartButtons() {
  const totals = getTotals();

  document.getElementById('cart-count').textContent = totals.count;

  const badge = document.getElementById('cart-badge');
  badge.textContent = totals.count;
  badge.hidden = totals.count === 0;

  const cartBar = document.getElementById('cart-bar');
  cartBar.hidden = totals.count === 0 || currentPage === 'checkout';
  document.body.classList.toggle('has-cartbar', !cartBar.hidden);

  const type = getOrderType() === 'pickup' ? 'Pickup' : 'Delivery';
  document.getElementById('cart-bar-meta').textContent = `${totals.count} ${totals.count === 1 ? 'item' : 'items'} · ${type}`;
  document.getElementById('cart-bar-total').textContent = formatPrice(totals.total);
}

renderCartButtons();
window.addEventListener('cart-change', renderCartButtons);

const openCount = locations.filter(isOpen).length;
document.getElementById('open-status').innerHTML = `
  <span class="header-statusDot ${openCount === 0 ? 'header-statusDotClosed' : ''}"></span>
  ${openCount} of ${locations.length} kitchens open now`;

const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('header-scrolled', window.scrollY > 40);
});

function saveHeaderHeight() {
  document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
}
saveHeaderHeight();
window.addEventListener('resize', saveHeaderHeight);
