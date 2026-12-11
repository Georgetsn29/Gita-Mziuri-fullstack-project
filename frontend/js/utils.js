export const root = window.location.pathname.includes('/pages/') ? '../' : './';

export function imagePath(image) {
  return root + 'assets/' + image;
}

export function formatPrice(price) {
  return price.toFixed(2) + ' ₾';
}

const paths = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6" stroke-width="2.25" stroke-linecap="square"/>',
  bag: '<path d="M4 7h16l-1.2 13H5.2L4 7Z" stroke-width="1.75"/><path d="M8.5 7V5.5a3.5 3.5 0 0 1 7 0V7" stroke-width="1.75"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16" stroke-width="1.75"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  trash: '<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  store: '<path d="m2 7 4.4-4.4A2 2 0 0 1 7.8 2h8.4a2 2 0 0 1 1.4.6L22 7M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M2 7h20v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7Z"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  home: '<path d="M4 10.5 12 4l8 6.5V20h-5.5v-6h-5v6H4v-9.5Z" stroke-width="1.75"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" stroke-width="1.75"/><circle cx="12" cy="9.5" r="2.5" stroke-width="1.75"/>',
  burger: '<path d="M4 9h16M5 9c0-3 3-5 7-5s7 2 7 5M4 13h16M5 17h14l-1 3H6l-1-3Z" stroke-width="1.75"/>',
  back: '<path d="M15 5l-7 7 7 7" stroke-width="2.25" stroke-linecap="square"/>',
  instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4zM17.5 6.5h.01"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  login: '<g fill="currentColor" stroke="none"><circle cx="12" cy="7" r="5"/><path d="M3 21a9 8 0 0 1 18 0a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/></g>',
};

export function icon(name, size = 18, className = '') {
  return `<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}

export function openOverlay(element) {
  element.hidden = false;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => element.classList.add('is-open'));
}

export function closeOverlay(element) {
  element.classList.remove('is-open');
  document.body.style.overflow = '';
  setTimeout(() => (element.hidden = true), 300);
}

const placeholder =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="#E7DCCB"/><g fill="none" stroke="#A79A8F" stroke-width="6"><rect x="150" y="105" width="100" height="80"/><circle cx="178" cy="132" r="9"/><path d="M150 175l34-30 22 18 16-12 28 24"/></g></svg>'
  );

document.addEventListener(
  'error',
  (event) => {
    const image = event.target;
    if (image.tagName === 'IMG' && image.src !== placeholder) {
      image.src = placeholder;
    }
  },
  true
);

document.querySelectorAll('img').forEach((image) => {
  if (image.complete && image.naturalWidth === 0) {
    image.src = placeholder;
  }
});
