import { locations, isOpen } from './data/locations.js';
import { icon, imagePath } from './utils.js';

const list = document.getElementById('location-list');
const filter = document.getElementById('location-filter');
const map = document.getElementById('location-map');

let showOnlyOpen = false;
let selectedId = null;

function renderFilter() {
  const openCount = locations.filter(isOpen).length;
  filter.innerHTML = `
    <button type="button" data-filter="all" class="locations-filterBtn ${!showOnlyOpen ? 'locations-filterBtnActive' : ''}">
      All <span class="locations-filterCount">${locations.length}</span>
    </button>
    <button type="button" data-filter="open" class="locations-filterBtn ${showOnlyOpen ? 'locations-filterBtnActive' : ''}">
      Open now <span class="locations-filterCount">${openCount}</span>
    </button>`;
}

function renderList() {
  const shown = showOnlyOpen ? locations.filter(isOpen) : locations;

  if (shown.length === 0) {
    list.innerHTML = '<p class="locations-empty">All kitchens are closed right now.</p>';
    return;
  }

  list.innerHTML = shown
    .map((location) => {
      const open = isOpen(location);
      const selected = location.id === selectedId;
      const number = locations.indexOf(location) + 1;

      return `
        <article class="locations-card ${selected ? 'locations-cardActive' : ''}">
          <div class="locations-cardTop">
            <img src="${imagePath(location.image)}" alt="" class="locations-cardImage" loading="lazy">
            <div class="locations-cardHead">
              <div class="locations-cardMeta">
                <span class="locations-locationIndex">0${number}</span>
                ${location.flagship ? '<span class="locations-flagshipTag">Flagship</span>' : ''}
              </div>
              <button type="button" data-select="${location.id}" class="locations-locationName">${location.name.toUpperCase()}</button>
              <span class="locations-status ${open ? 'locations-statusOpen' : 'locations-statusClosed'}">
                <span class="locations-statusDot"></span>${open ? 'Open now' : 'Closed now'}
              </span>
            </div>
          </div>

          <div class="locations-cardDetails">
            <div class="locations-addrBlock">
              <p class="locations-detailPrimary">${location.address}</p>
              <p class="locations-detailSecondary">${location.transit}</p>
              <a href="tel:${location.phone.replaceAll(' ', '')}" class="locations-phone">${location.phone}</a>
            </div>
            <div class="locations-hoursGrid">
              <span>Mon–Thu</span><span>${location.hoursWeekday}</span>
              <span>Fri–Sun</span><span>${location.hoursWeekend}</span>
            </div>
          </div>

          <div class="locations-actions">
            <a href="menu.html" class="locations-primaryBtn ${selected ? '' : 'locations-primaryBtnQuiet'}">Order from ${location.name} ${icon('arrow')}</a>
            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}" target="_blank" rel="noopener noreferrer" data-select="${location.id}" class="locations-textBtn">get directions ${icon('arrow', 16)}</a>
          </div>
        </article>`;
    })
    .join('');
}

document.querySelector('.locations-locations').addEventListener('click', (event) => {
  const filterButton = event.target.closest('[data-filter]');
  if (filterButton) {
    showOnlyOpen = filterButton.dataset.filter === 'open';
    renderFilter();
    renderList();
    return;
  }

  const selectButton = event.target.closest('[data-select]');
  if (selectButton) {
    const location = locations.find((item) => item.id === selectButton.dataset.select);
    selectedId = location.id;
    map.src = location.map;
    renderList();

    if (window.innerWidth < 1024) {
      map.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
});

renderFilter();
renderList();
