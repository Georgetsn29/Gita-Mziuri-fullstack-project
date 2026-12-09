import { getCartItems, getTotals, getOrderType, setOrderType, changeQuantity, FREE_DELIVERY_FROM } from './cart.js';
import { root, icon, formatPrice, imagePath, openOverlay, closeOverlay } from './utils.js';

document.body.insertAdjacentHTML(
  'beforeend',
  `
  <div class="cart-root" id="cart" hidden>
    <div class="cart-backdrop" data-close-cart></div>
    <aside class="cart-drawer" role="dialog" aria-label="Your order">
      <div class="cart-header">
        <span class="cart-dragHandle"></span>
        <div class="cart-headerRow">
          <div>
            <h2 class="cart-heading">Your order</h2>
            <p class="cart-subheading" id="cart-items-count"></p>
          </div>
          <button type="button" class="cart-closeButton" data-close-cart aria-label="Close">${icon('close', 20)}</button>
        </div>
        <div class="cart-segmented" id="cart-type"></div>
        <div class="cart-freeBar" id="cart-free">
          <p class="cart-freeText" id="cart-free-text"></p>
          <div class="cart-freeTrack">
            <div class="cart-freeFill" id="cart-free-fill"></div>
          </div>
        </div>
      </div>
      <div class="cart-itemList" id="cart-list"></div>
      <div class="cart-footer" id="cart-footer"></div>
    </aside>
  </div>
`
);

const cart = document.getElementById('cart');

export function openCart() {
  openOverlay(cart);
}

function closeCart() {
  closeOverlay(cart);
}

function renderCart() {
  const items = getCartItems();
  const totals = getTotals();
  const orderType = getOrderType();

  document.getElementById('cart-items-count').textContent = `${totals.count} ${totals.count === 1 ? 'item' : 'items'}`;

  const types = [
    { id: 'delivery', icon: 'truck', text: 'Delivery', time: '25–40′' },
    { id: 'pickup', icon: 'store', text: 'Pickup', time: '15–20′' },
  ];
  document.getElementById('cart-type').innerHTML = types
    .map((type) => {
      const active = type.id === orderType;
      return `
        <button type="button" data-type="${type.id}" class="cart-segment ${active ? 'cart-segmentActive' : ''}">
          ${active ? '<span class="cart-segmentPill"></span>' : ''}
          ${icon(type.icon, 16)}<span>${type.text}</span><span class="cart-segmentTime">${type.time}</span>
        </button>`;
    })
    .join('');

  const left = FREE_DELIVERY_FROM - totals.subtotal;
  document.getElementById('cart-free').hidden = items.length === 0 || orderType === 'pickup';
  document.getElementById('cart-free-text').innerHTML =
    left > 0
      ? `Add <strong>${formatPrice(left)}</strong> more for free delivery`
      : `<strong class="cart-freeDone">You've unlocked free delivery ✓</strong>`;
  const fill = document.getElementById('cart-free-fill');
  fill.style.transform = `scaleX(${Math.min(1, totals.subtotal / FREE_DELIVERY_FROM)})`;
  fill.classList.toggle('cart-freeFillDone', left <= 0);

  const list = document.getElementById('cart-list');
  if (items.length === 0) {
    list.innerHTML = `
      <div class="cart-emptyState">
        <span class="cart-emptyIcon">${icon('bag', 26)}</span>
        <p class="cart-emptyTitle">Your cart is empty</p>
        <p class="cart-emptyDesc">Add a burger, some fries and a shake to start your order.</p>
        <a href="${root}pages/menu.html" class="cart-browseButton">Browse the menu ${icon('arrow', 16)}</a>
      </div>`;
  } else {
    list.innerHTML = `
      <ul class="cart-items">
        ${items
          .map(
            (item) => `
            <li class="cart-itemRow">
              <img src="${imagePath(item.image)}" alt="" class="cart-thumb">
              <div class="cart-itemBody">
                <div class="cart-itemTop">
                  <h3 class="cart-itemName">${item.name}</h3>
                  <span class="cart-itemTotalPrice">${formatPrice(item.total)}</span>
                </div>
                <div class="cart-itemActions">
                  <span></span>
                  <div class="cart-qtyControl">
                    <button type="button" class="cart-qtyButton ${item.quantity === 1 ? 'cart-qtyRemove' : ''}"
                      data-id="${item.id}" data-change="-1" aria-label="Remove one">
                      ${item.quantity === 1 ? icon('trash', 15) : icon('minus', 16)}
                    </button>
                    <span class="cart-qtyDisplay">${item.quantity}</span>
                    <button type="button" class="cart-qtyButton" data-id="${item.id}" data-change="1" aria-label="Add one">
                      ${icon('plus', 16)}
                    </button>
                  </div>
                </div>
              </div>
            </li>`
          )
          .join('')}
      </ul>`;
  }

  const footer = document.getElementById('cart-footer');
  footer.hidden = items.length === 0;
  footer.innerHTML = `
    <dl class="cart-breakdown">
      <div class="cart-breakdownRow"><dt>Subtotal</dt><dd>${formatPrice(totals.subtotal)}</dd></div>
      <div class="cart-breakdownRow">
        <dt>${orderType === 'delivery' ? 'Delivery' : 'Pickup'}</dt>
        <dd class="${totals.deliveryFee === 0 ? 'cart-freeValue' : ''}">${totals.deliveryFee === 0 ? 'Free' : formatPrice(totals.deliveryFee)}</dd>
      </div>
    </dl>
    <a href="${root}pages/checkout.html" class="cart-checkoutButton">
      <span class="cart-checkoutLabel">Checkout <span class="cart-checkoutSub">VAT included</span></span>
      <span class="cart-checkoutTotal">${formatPrice(totals.total)} ${icon('arrow', 18)}</span>
    </a>`;
}

cart.addEventListener('click', (event) => {
  if (event.target.closest('[data-close-cart]')) {
    closeCart();
    return;
  }

  const typeButton = event.target.closest('[data-type]');
  if (typeButton) {
    setOrderType(typeButton.dataset.type);
    return;
  }

  const qtyButton = event.target.closest('[data-change]');
  if (qtyButton) {
    changeQuantity(qtyButton.dataset.id, Number(qtyButton.dataset.change));
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !cart.hidden) closeCart();
});

renderCart();
window.addEventListener('cart-change', renderCart);
