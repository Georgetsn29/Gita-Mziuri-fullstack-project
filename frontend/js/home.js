import { menuItems } from './data/menu.js';
import { locations, isOpen } from './data/locations.js';
import { addToCart, getOrderType, setOrderType } from './cart.js';
import { openProduct } from './product.js';
import { icon, formatPrice, imagePath } from './utils.js';

const modes = document.getElementById('home-modes');

function renderModes() {
  const types = [
    { id: 'pickup', text: 'Pickup', time: '~20 min' },
    { id: 'delivery', text: 'Delivery', time: '25–40 min' },
  ];
  modes.innerHTML = types
    .map(
      (type) => `
      <button type="button" data-mode="${type.id}" class="home-appMode ${type.id === getOrderType() ? 'home-appModeOn' : ''}">
        <span class="home-appModeLabel">${type.text}</span>
        <span class="home-appModeEta">${type.time}</span>
      </button>`
    )
    .join('');
}

modes.addEventListener('click', (event) => {
  const button = event.target.closest('[data-mode]');
  if (button) setOrderType(button.dataset.mode);
});

renderModes();
window.addEventListener('cart-change', renderModes);

const popular = document.getElementById('home-popular');

popular.innerHTML = menuItems
  .filter((item) => item.popular)
  .slice(0, 4)
  .map(
    (item) => `
    <div class="home-appTile">
      <button type="button" data-open="${item.id}" class="home-appTileImg" aria-label="${item.name}">
        <img src="${imagePath(item.image)}" alt="" loading="lazy">
      </button>
      <div class="home-appTileBody">
        <button type="button" data-open="${item.id}" class="home-appTileText">
          <span class="home-appTileName">${item.name}</span>
          <span class="home-appTilePrice">${formatPrice(item.price)}</span>
        </button>
        <button type="button" data-add="${item.id}" class="home-appPlus" aria-label="Add ${item.name}">+</button>
      </div>
    </div>`
  )
  .join('');

popular.addEventListener('click', (event) => {
  const addButton = event.target.closest('[data-add]');
  if (addButton) {
    addToCart(addButton.dataset.add);
    return;
  }

  const openButton = event.target.closest('[data-open]');
  if (openButton) openProduct(openButton.dataset.open);
});

function statusLabel(location) {
  return isOpen(location)
    ? `<span class="home-status home-statusOpen"><span class="home-statusDot"></span>Open now</span>`
    : `<span class="home-status home-statusClosed"><span class="home-statusDot"></span>Closed</span>`;
}

document.getElementById('home-app-kitchens').innerHTML = locations
  .map(
    (location) => `
    <a href="pages/location.html" class="home-appKitchen">
      <span class="home-appKitchenText">
        <span class="home-appKitchenName">${location.name.toUpperCase()}</span>
        <span class="home-appKitchenAddr">${location.address}</span>
      </span>
      ${statusLabel(location)}
    </a>`
  )
  .join('');

document.getElementById('home-locations').innerHTML = locations
  .map(
    (location) => `
    <div class="home-locationRow">
      <img src="${imagePath(location.image)}" alt="" class="home-locationImage" loading="lazy">
      <div class="home-locationName">
        <h3><a href="pages/location.html">${location.name}</a></h3>
        ${location.flagship ? '<span class="home-flagTag">Flagship</span>' : ''}
      </div>
      <div class="home-locationAddr">
        <p class="home-addr">${location.address}</p>
        <p class="home-note">${location.transit}</p>
      </div>
      <div class="home-locationHours">
        ${statusLabel(location)}
        <span>Mon–Thu ${location.hoursWeekday}</span>
        <span>Fri–Sun ${location.hoursWeekend}</span>
      </div>
      <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}"
        target="_blank" rel="noopener noreferrer" class="home-btnOutline">Directions ${icon('arrow', 20)}</a>
    </div>`
  )
  .join('');
