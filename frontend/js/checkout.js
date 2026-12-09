// Checkout page: delivery or pickup, the form, the order summary and "Place order".
import { locations, isOpen } from './data/locations.js';
import { getCartItems, getTotals, getOrderType, setOrderType, clearCart } from './cart.js';
import { icon, formatPrice, imagePath } from './utils.js';

const form = document.getElementById('checkout-form');
let pickupKitchen = locations[0].id;

function showMessage(title, text, iconName) {
  document.getElementById('checkout').innerHTML = `
    <div class="checkout-emptyState">
      <span class="checkout-emptyIcon">${icon(iconName, 26)}</span>
      <h1 class="checkout-emptyTitle">${title}</h1>
      <p class="checkout-emptyDesc">${text}</p>
      <a href="menu.html" class="checkout-primaryBtn">Back to the menu</a>
    </div>`;
}

function renderType() {
  const type = getOrderType();

  document.querySelectorAll('#checkout-types [data-type]').forEach((card) => {
    const active = card.dataset.type === type;
    card.classList.toggle('checkout-typeCardActive', active);
    card.querySelector('.checkout-radio').classList.toggle('checkout-radioOn', active);
    card.querySelector('.checkout-radio').innerHTML = active ? icon('check', 12) : '';
  });

  document.getElementById('step-three-title').textContent = type === 'delivery' ? 'Delivery address' : 'Pickup location';
  document.getElementById('delivery-fields').hidden = type !== 'delivery';
  document.getElementById('pickup-list').hidden = type !== 'pickup';
}

function renderPickupList() {
  document.getElementById('pickup-list').innerHTML = locations
    .map((location) => {
      const active = location.id === pickupKitchen;
      const open = isOpen(location);
      return `
        <button type="button" data-pickup="${location.id}" class="checkout-pickupCard ${active ? 'checkout-typeCardActive' : ''}">
          <span class="checkout-typeText">
            <span class="checkout-typeTitle">
              ${location.name}
              <span class="checkout-status ${open ? 'checkout-statusOpen' : 'checkout-statusClosed'}">${open ? 'Open' : 'Closed'}</span>
            </span>
            <span class="checkout-typeSub">${location.address} · Mon–Thu ${location.hoursWeekday}</span>
          </span>
          <span class="checkout-radio ${active ? 'checkout-radioOn' : ''}">${active ? icon('check', 12) : ''}</span>
        </button>`;
    })
    .join('');
}

function renderSummary() {
  const items = getCartItems();
  const totals = getTotals();

  const summary = `
    <ul class="checkout-summaryItems">
      ${items
        .map(
          (item) => `
          <li class="checkout-summaryItem">
            <span class="checkout-summaryThumbWrap">
              <img src="${imagePath(item.image)}" alt="" class="checkout-summaryThumb">
              <span class="checkout-summaryQty">${item.quantity}</span>
            </span>
            <span class="checkout-summaryInfo">
              <span class="checkout-summaryName">${item.name}</span>
            </span>
            <span class="checkout-summaryPrice">${formatPrice(item.total)}</span>
          </li>`
        )
        .join('')}
    </ul>
    <dl class="checkout-totals">
      <div class="checkout-totalLine"><dt>Subtotal</dt><dd>${formatPrice(totals.subtotal)}</dd></div>
      <div class="checkout-totalLine">
        <dt>${getOrderType() === 'delivery' ? 'Delivery' : 'Pickup'}</dt>
        <dd class="${totals.deliveryFee === 0 ? 'checkout-freeValue' : ''}">${totals.deliveryFee === 0 ? 'Free' : formatPrice(totals.deliveryFee)}</dd>
      </div>
      <div class="checkout-grandTotalLine">
        <dt>Total<span class="checkout-vatNote">VAT included</span></dt>
        <dd>${formatPrice(totals.total)}</dd>
      </div>
    </dl>`;

  document.querySelectorAll('[data-summary]').forEach((element) => (element.innerHTML = summary));
  document.querySelectorAll('[data-total]').forEach((element) => (element.textContent = formatPrice(totals.total)));
}

function showError(name, message) {
  const input = form.elements[name];
  const errorText = input.parentElement.querySelector('.checkout-errorText');
  input.classList.toggle('checkout-inputError', message !== '');
  errorText.textContent = message;
  errorText.hidden = message === '';
}

function checkForm() {
  const fullName = form.elements.fullName.value.trim();
  const phone = form.elements.phone.value.trim();
  const email = form.elements.email.value.trim();
  const address = form.elements.address.value.trim();
  let isValid = true;

  showError('fullName', '');
  showError('phone', '');
  showError('email', '');
  showError('address', '');

  if (fullName === '') {
    showError('fullName', 'Full name is required');
    isValid = false;
  }
  if (phone.length < 9) {
    showError('phone', 'Valid phone (+995) is required');
    isValid = false;
  }
  if (!email.includes('@')) {
    showError('email', 'Valid email is required');
    isValid = false;
  }
  if (getOrderType() === 'delivery' && address === '') {
    showError('address', 'Street address is required');
    isValid = false;
  }

  if (!isValid) {
    form.querySelector('.checkout-inputError').focus();
  }
  return isValid;
}

form.addEventListener('click', (event) => {
  const typeCard = event.target.closest('[data-type]');
  if (typeCard) {
    setOrderType(typeCard.dataset.type);
    return;
  }

  const pickupCard = event.target.closest('[data-pickup]');
  if (pickupCard) {
    pickupKitchen = pickupCard.dataset.pickup;
    renderPickupList();
  }
});

form.addEventListener('input', (event) => {
  if (event.target.classList.contains('checkout-inputError')) showError(event.target.name, '');
});

document.getElementById('summary-toggle').addEventListener('click', () => {
  const body = document.getElementById('summary-mobile');
  body.hidden = !body.hidden;
  document.getElementById('summary-toggle-text').textContent = body.hidden ? 'Show order summary' : 'Hide order summary';
  document.querySelector('.checkout-chevron').classList.toggle('checkout-chevronOpen', !body.hidden);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!checkForm()) return;

  const orderNumber = Math.floor(1000 + Math.random() * 9000);
  const name = form.elements.fullName.value.trim().replaceAll('<', '&lt;');
  const message =
    getOrderType() === 'delivery'
      ? 'Your order will be at your door in 25–40 minutes.'
      : 'Your order will be ready for pickup in about 20 minutes.';

  clearCart();
  showMessage(`Thank you, ${name}!`, `Order #${orderNumber}. ${message}`, 'check');
  window.scrollTo(0, 0);
});

function render() {
  if (getCartItems().length === 0) {
    if (form.isConnected) showMessage('Your cart is empty', 'Add something from the menu to place an order.', 'bag');
    return;
  }
  renderType();
  renderSummary();
}

renderPickupList();
render();
window.addEventListener('cart-change', render);
