import { menuItems } from './data/menu.js';
import { addToCart } from './cart.js';
import { icon, formatPrice, imagePath, openOverlay, closeOverlay } from './utils.js';

export function productCard(item) {
  return `
    <article class="card-card" data-id="${item.id}">
      <button type="button" class="card-imageContainer" data-open aria-label="${item.name}">
        <img src="${imagePath(item.image)}" alt="" class="card-cardImage" loading="lazy" width="400" height="300">
      </button>

      <div class="card-infoWrap">
        <div class="card-namePriceLine">
          <h3 class="card-title">
            <button type="button" class="card-titleButton" data-open>${item.name}</button>
          </h3>
          <span class="card-price">${formatPrice(item.price)}</span>
        </div>

        <p class="card-shortDescription">${item.description}</p>

        <div class="card-actionsRow">
          <span class="card-meta">
            <span class="card-metaWide">${item.size || item.category}</span>
            <span class="card-metaPhone">${formatPrice(item.price)}</span>
          </span>
          <div class="card-actionBtns">
            <button type="button" class="card-addBtn" data-add>
              <span>Add</span>${icon('plus', 16)}
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

export function setupProductClicks(container) {
  container.addEventListener('click', (event) => {
    const card = event.target.closest('[data-id]');
    if (!card) return;
    const id = card.dataset.id;

    const addButton = event.target.closest('[data-add]');
    if (addButton) {
      addToCart(id);
      showAdded(addButton);
      return;
    }

    if (event.target.closest('[data-open]')) {
      openProduct(id);
    }
  });
}

function showAdded(button) {
  button.classList.add('card-added');
  button.innerHTML = `<span>Added</span>${icon('check', 16)}`;
  setTimeout(() => {
    button.classList.remove('card-added');
    button.innerHTML = `<span>Add</span>${icon('plus', 16)}`;
  }, 1200);
}

document.body.insertAdjacentHTML(
  'beforeend',
  `
  <div class="modal-overlay" id="product-modal" hidden>
    <div class="modal-backdrop" data-close-modal></div>
    <div class="modal-dialog" role="dialog" aria-modal="true">
      <div class="modal-dragIndicator"></div>
      <button type="button" class="modal-imageCloseButton" data-close-modal aria-label="Close">${icon('close', 22)}</button>
      <div class="modal-scrollArea" id="modal-content"></div>
      <div class="modal-bottomBar">
        <div class="modal-mainQtyStepper">
          <button type="button" class="modal-mainQtyBtn" id="modal-minus" aria-label="Remove one">-</button>
          <span class="modal-mainQtyDisplay" id="modal-qty">1</span>
          <button type="button" class="modal-mainQtyBtn" id="modal-plus" aria-label="Add one">+</button>
        </div>
        <button type="button" class="modal-submitBtn" id="modal-add"></button>
      </div>
    </div>
  </div>
`
);

const modal = document.getElementById('product-modal');
let currentItem = null;
let quantity = 1;

export function openProduct(id) {
  currentItem = menuItems.find((item) => item.id === id);
  quantity = 1;

  document.getElementById('modal-content').innerHTML = `
    <div class="modal-imageSlot">
      <span class="modal-imageCategory">${currentItem.category}</span>
      <div class="modal-imageFrame">
        <img src="${imagePath(currentItem.image)}" alt="${currentItem.name}" class="modal-modalImage">
      </div>
    </div>
    <div class="modal-headerInfo">
      <div class="modal-titleRow">
        <h2 class="modal-itemTitle">${currentItem.name}</h2>
        <span class="modal-itemPrice">${formatPrice(currentItem.price)}</span>
      </div>
    </div>
    <div class="modal-descWrap">
      <p class="modal-description">${currentItem.description}</p>
    </div>
  `;

  updateButton();
  document.getElementById('modal-content').scrollTop = 0;
  openOverlay(modal);
}

function updateButton() {
  document.getElementById('modal-qty').textContent = quantity;
  document.getElementById('modal-add').textContent = `Add · ${formatPrice(currentItem.price * quantity)}`;
}

document.getElementById('modal-minus').addEventListener('click', () => {
  if (quantity > 1) quantity--;
  updateButton();
});

document.getElementById('modal-plus').addEventListener('click', () => {
  quantity++;
  updateButton();
});

document.getElementById('modal-add').addEventListener('click', (event) => {
  addToCart(currentItem.id, quantity);
  event.target.textContent = 'Added ✓';
  setTimeout(() => closeOverlay(modal), 300);
});

modal.querySelectorAll('[data-close-modal]').forEach((button) => {
  button.addEventListener('click', () => closeOverlay(modal));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) closeOverlay(modal);
});
