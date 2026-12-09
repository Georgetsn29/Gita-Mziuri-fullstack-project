const overlay = document.createElement('div')
overlay.className = 'cart-overlay'

const sidebar = document.createElement("aside");
sidebar.className = "cart-sidebar";
sidebar.setAttribute("aria-hidden", "true");

const cartHeader = document.createElement('div')
cartHeader.setAttribute('class', 'cartHeader')
const cartheader_txt_wrapper = document.createElement('div')
cartheader_txt_wrapper.setAttribute('class', 'cartHeader-txt-wrapper')

const cartHeader_title = document.createElement('p')
cartHeader_title.innerHTML = 'Your order'
cartHeader_title.setAttribute('class', 'cartHeader__title')
const cartHeader_itemCount = document.createElement('p')
cartHeader_itemCount.innerHTML = '0 items'
cartHeader_itemCount.setAttribute('class', 'cartHeader__itemCount')


const closeBtn = document.createElement("button");
closeBtn.type = "button";
closeBtn.className = "close-cart-btn";
closeBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" stroke="currentColor" stroke-width="2.25"></path></svg>';

const content = document.createElement("div");
content.className = "cart-sidebar__content";
const content_icon = document.createElement('p')
content_icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-bag" aria-hidden="true"><path d="M16 10a4 4 0 0 1-8 0"></path><path d="M3.103 6.034h17.794"></path><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"></path></svg>'
content_icon.className = 'cart-sidebar__content__icon'

const content_title = document.createElement('p')
content_title.innerHTML = 'Your order slip is empty'
content_title.className = 'cart-sidebar__content__title'

const content_desc = document.createElement('p')
content_desc.innerHTML = "You haven't selected any burgers or side dishes yet. Browse our plancha menu to begin."
content_desc.className = 'cart-sidebar__content__desc'

const inPagesDir = window.location.pathname.includes('/pages/')
const base = inPagesDir ? '../' : '';
const menuPath = 'pages/menu.html'

const content_browseBtn = document.createElement('a')
content_browseBtn.href = base + menuPath
content_browseBtn.innerHTML = 'browse menu & order <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>'
content_browseBtn.className ='cart-sidebar__content__browseBtn'

function setPageScrollLocked(locked) {
  document.documentElement.classList.toggle("no-scroll", locked);
  document.body.classList.toggle("no-scroll", locked);
}

function closeCartSidebar() {
  sidebar.classList.remove("is-open");
  overlay.classList.remove('is-open')
  sidebar.setAttribute("aria-hidden", "true");
  setPageScrollLocked(false);

}

export function openCartSidebar() {
  sidebar.classList.add("is-open");
  overlay.classList.add('is-open')
  sidebar.setAttribute("aria-hidden", "false");
  setPageScrollLocked(true);
}

closeBtn.addEventListener("click", closeCartSidebar);
overlay.addEventListener('click', closeCartSidebar)

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
    closeCartSidebar()
  }
})

sidebar.append(cartHeader);
cartHeader.append(cartheader_txt_wrapper, closeBtn);
cartheader_txt_wrapper.append(cartHeader_title, cartHeader_itemCount)
sidebar.appendChild(content);
content.append(content_icon, content_title, content_desc, content_browseBtn)
document.body.append(overlay, sidebar);