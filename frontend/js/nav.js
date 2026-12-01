const header = document.querySelector('#header')

const base = window.location.pathname.includes('/pages/') ? '../' : ''

const logo_wrapper = document.createElement('div')
logo_wrapper.className = 'logo_wrapper'

const logo = document.createElement('a')
logo.setAttribute('href', base + 'index.html')
logo.innerHTML = 'bun <span class="logo_span" >&</span> patty'
logo.className = 'logo'

const logo_desc = document.createElement('p')
logo_desc.innerHTML = 'smash burger bar <br> in tbilisi'
logo_desc.className = 'logo_desc'


const nav_link_wrapper = document.createElement('nav')
nav_link_wrapper.className = 'nav_link_wrapper'

const ul = document.createElement('ul')
ul.className = 'nav_link_ul'

const links = [
    {
        text: 'Home',
        href: 'index.html'
    },
    {
        text: 'Menu',
        href: 'pages/menu.html'
    },
    {
        text: 'Location',
        href: 'pages/location.html'
    },
    {
        text: 'Our Kitchen',
        href: 'pages/ourKitchen.html'
    },
    {
        text: 'Contact',
        href: 'pages/contact.html'
    },
]

for(const item of links) {
    const li = document.createElement('li')
    const a = document.createElement('a')

    a.textContent = item.text
    a.href = base + item.href
    a.setAttribute('class', 'nav_link__a')

    if (a.href === window.location.href) {
        a.classList.add('active')
    }

    li.appendChild(a)
    ul.appendChild(li)
}

// document.addEventListener("DOMContentLoaded", () => {
//   const currentPath = window.location.pathname;
//   const navLinks = document.querySelectorAll("nav a");

//   navLinks.forEach(link => {
//     // Matches the link's path with the current URL path
//     if (link.getAttribute("href") === currentPath || link.href === window.location.href) {
//       link.classList.add("active");
//     }
//   });
// });


const order = document.createElement('div')
order.className = 'order-wrapper'

const cart = document.createElement('button')
cart.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16l-1.2 13H5.2L4 7Z" stroke="currentColor" stroke-width="1.75"></path><path d="M8.5 7V5.5a3.5 3.5 0 0 1 7 0V7" stroke="currentColor" stroke-width="1.75"></path></svg> cart <span class="cart-count">0</span>'
cart.setAttribute('class', 'cart')

const oredr_btn = document.createElement('a')
oredr_btn.setAttribute('href', '#')
oredr_btn.setAttribute('class', 'order-btn')
oredr_btn.innerHTML = 'order now <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.25" stroke-linecap="square"></path></svg>'


header.appendChild(logo_wrapper)
header.appendChild(nav_link_wrapper)
nav_link_wrapper.appendChild(ul)
header.appendChild(order)
order.appendChild(cart)
order.appendChild(oredr_btn)
logo_wrapper.appendChild(logo)
logo_wrapper.appendChild(logo_desc)