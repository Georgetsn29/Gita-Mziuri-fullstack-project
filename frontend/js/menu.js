import { menuItems, categories } from './data/menu.js';
import { getCartItems, getTotals, getOrderType, setOrderType, changeQuantity } from './cart.js';
import { productCard, setupProductClicks } from './product.js';
import { icon, formatPrice } from './utils.js';

const sections = document.getElementById('menu-sections');
const chips = document.getElementById('menu-chips');
const sideLinks = document.getElementById('menu-side-links');
const searchInputs = document.querySelectorAll('[data-search]');
const sortSelect = document.getElementById('menu-sort');

let searchText = '';
let activeCategory = categories[0];

function sectionId(category) {
  return 'section-' + category.toLowerCase().replace(' ', '-');
}

function countItems(category) {
  return menuItems.filter((item) => item.category === category).length;
}

chips.innerHTML = categories
  .map(
    (category) => `
    <button type="button" data-category="${category}" class="shop-categoryChip">
      <span class="shop-chipPill"></span>
      <span class="shop-chipText">${category}</span>
      <span class="shop-chipCount">${countItems(category)}</span>
    </button>`
  )
  .join('');

sideLinks.innerHTML = categories
  .map(
    (category) => `
    <button type="button" data-category="${category}" class="shop-sideLink">
      <span class="shop-sideLabel">${category}</span>
      <span class="shop-sideCount">${String(countItems(category)).padStart(2, '0')}</span>
    </button>`
  )
  .join('');

function setActive(category) {
  activeCategory = category;
  chips.querySelectorAll('[data-category]').forEach((button) => {
    button.classList.toggle('shop-chipActive', button.dataset.category === category);
  });
  sideLinks.querySelectorAll('[data-category]').forEach((button) => {
    button.classList.toggle('shop-sideLinkActive', button.dataset.category === category);
  });
}

function topSpace() {
  const header = document.getElementById('header').offsetHeight;
  const toolbar = document.querySelector('.shop-stickyToolbar').offsetHeight;
  return header + toolbar + 16;
}

function scrollToCategory(category) {
  const section = document.getElementById(sectionId(category));
  if (!section) return;
  const top = section.getBoundingClientRect().top + window.scrollY - topSpace();
  window.scrollTo({ top: top, behavior: 'smooth' });
  setActive(category);
}

document.querySelectorAll('#menu-chips, #menu-side-links').forEach((list) => {
  list.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (button) scrollToCategory(button.dataset.category);
  });
});

window.addEventListener('scroll', () => {
  let current = categories[0];
  sections.querySelectorAll('section').forEach((section) => {
    if (section.getBoundingClientRect().top - topSpace() < 40) {
      current = section.dataset.category;
    }
  });

  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50;
  const lastSection = sections.querySelector('section:last-of-type');
  if (atBottom && lastSection) current = lastSection.dataset.category;
  if (current !== activeCategory) setActive(current);
});

function renderItems(items) {
  const groups = [...new Set(items.map((item) => item.group).filter(Boolean))];
  if (groups.length === 0) {
    return `<div class="shop-productGrid">${items.map(productCard).join('')}</div>`;
  }

  return groups
    .map((group) => {
      const groupItems = items.filter((item) => item.group === group);
      return `
        <div class="shop-subGroup">
          <h3 class="shop-subGroupTitle"><span>${group}</span></h3>
          <div class="shop-productGrid">${groupItems.map(productCard).join('')}</div>
        </div>`;
    })
    .join('');
}

function renderSections() {
  let items = menuItems.filter((item) => (item.name + ' ' + item.description).toLowerCase().includes(searchText));

  if (sortSelect.value === 'price-asc') items = [...items].sort((a, b) => a.price - b.price);
  if (sortSelect.value === 'price-desc') items = [...items].sort((a, b) => b.price - a.price);

  if (items.length === 0) {
    sections.innerHTML = `
      <div class="shop-emptyState">
        <span class="shop-emptyIcon">${icon('search', 24)}</span>
        <p class="shop-emptyStateTitle">Nothing found</p>
        <p class="shop-emptyStateDesc">Try another word, like “cheese” or “fries”.</p>
        <button type="button" class="shop-emptyClearBtn" id="menu-clear">Clear search</button>
      </div>`;
    document.getElementById('menu-clear').addEventListener('click', () => setSearch(''));
    return;
  }

  sections.innerHTML = categories
    .map((category, index) => {
      const categoryItems = items.filter((item) => item.category === category);
      if (categoryItems.length === 0) return '';

      return `
        <section id="${sectionId(category)}" data-category="${category}" class="shop-menuSection">
          <div class="shop-categoryHeader">
            <span class="shop-categoryIndex">0${index + 1}</span>
            <h2 class="shop-categoryTitle">${category}</h2>
            <span class="shop-categoryCount">${categoryItems.length} ${categoryItems.length === 1 ? 'item' : 'items'}</span>
          </div>
          ${renderItems(categoryItems)}
        </section>`;
    })
    .join('');
}

function setSearch(text) {
  searchText = text.trim().toLowerCase();
  searchInputs.forEach((input) => (input.value = text));
  renderSections();
}

searchInputs.forEach((input) => {
  input.addEventListener('input', () => setSearch(input.value));
});

sortSelect.addEventListener('change', renderSections);
setupProductClicks(sections);

function renderMode() {
  const type = getOrderType();
  document.querySelectorAll('#menu-mode [data-mode]').forEach((button) => {
    button.classList.toggle('shop-modeBtnActive', button.dataset.mode === type);
  });
  document.getElementById('menu-mode-note').textContent =
    type === 'pickup' ? 'Ready in ~20 min' : '25–40 min · free over 50 ₾';
}

document.getElementById('menu-mode').addEventListener('click', (event) => {
  const button = event.target.closest('[data-mode]');
  if (button) setOrderType(button.dataset.mode);
});

const panel = document.getElementById('menu-cart-panel');

function renderPanel() {
  const items = getCartItems();
  const totals = getTotals();

  let html = `
    <div class="panel-head">
      <h2 class="panel-title">Your order</h2>
      <span class="panel-count">${totals.count} ${totals.count === 1 ? 'item' : 'items'}</span>
    </div>`;

  if (items.length === 0) {
    html += '<p class="panel-empty">Nothing here yet. Add a burger to start your order.</p>';
  } else {
    html += `
      <div class="panel-lines">
        ${items
          .map(
            (item) => `
            <div class="panel-line">
              <div class="panel-lineTop">
                <span class="panel-lineName">${item.name}</span>
                <span class="panel-lineTotal">${formatPrice(item.total)}</span>
              </div>
              <div class="panel-qty">
                <button type="button" data-id="${item.id}" data-change="-1" aria-label="Remove one">−</button>
                <span>${item.quantity}</span>
                <button type="button" data-id="${item.id}" data-change="1" aria-label="Add one">+</button>
              </div>
            </div>`
          )
          .join('')}
      </div>
      <div class="panel-totals">
        <div class="panel-row"><span>Subtotal</span><span class="panel-num">${formatPrice(totals.subtotal)}</span></div>
        <div class="panel-row">
          <span>${getOrderType() === 'pickup' ? 'Pickup' : 'Delivery'}</span>
          <span class="panel-num">${totals.deliveryFee === 0 ? 'Free' : formatPrice(totals.deliveryFee)}</span>
        </div>
        <div class="panel-grand"><span>Total</span><span>${formatPrice(totals.total)}</span></div>
        <a href="checkout.html" class="panel-checkout"><span>Checkout</span>${icon('arrow', 20)}</a>
      </div>`;
  }

  panel.innerHTML = html;
}

panel.addEventListener('click', (event) => {
  const button = event.target.closest('[data-change]');
  if (button) changeQuantity(button.dataset.id, Number(button.dataset.change));
});

renderSections();
renderMode();
renderPanel();
setActive(categories[0]);

window.addEventListener('cart-change', () => {
  renderMode();
  renderPanel();
});

const fromLink = categories.find((category) => '#' + sectionId(category) === window.location.hash);
if (fromLink) setTimeout(() => scrollToCategory(fromLink), 100);
