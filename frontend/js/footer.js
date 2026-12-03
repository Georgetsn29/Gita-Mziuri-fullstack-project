const ARROW_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.25" stroke-linecap="square"></path></svg>'

const footer = document.querySelector('#footer')

const footer_head_wrapper = document.createElement('div')
footer_head_wrapper.setAttribute('class', 'footer-head-wrapper')

const footer_head_content = document.createElement('div')


// ? title
const footer_title = document.createElement('p')
footer_title.innerHTML = 'hungry? <br> order ahead<span class="footer-title_span">.</span>'
footer_title.setAttribute('class', 'footer-title')


// ? btn
const footer_btn_wrapper = document.createElement('div')
footer_btn_wrapper.setAttribute('class', 'footer_btn_wrapper')

function createlink({ label, href, className = '' }) {
    const link = document.createElement('a')
    link.href = href
    if (className) {
        link.className = className
    }

    const labelSpan = document.createElement('span')
    labelSpan.textContent = label

    link.append(labelSpan)
    link.insertAdjacentHTML('beforeend', ARROW_SVG)

    return link
}

const footer_btn1 = createlink({
    label: 'order for pickup',
    href: './error.html',
    className: 'footer-btn-1'
})

const footer_btn2 = createlink({
    label: 'track an order',
    href: './error.html',
    className: 'footer-btn-2'
})


// ? list
const footer_link_data = [
    {
        title: 'Visit',
        links: [
            { text: 'Vera', href: './error.html'},
            { text: 'Vake', href: './error.html'},
            { text: 'Sololaki', href: './error.html'},
            { text: 'Opening hours', href: './error.html'}
        ]
    },
    {
        title: 'Menu',
        links: [
            { text: 'Burgers', href: './error.html'},
            { text: 'Side & Sauces', href: './error.html'},
            { text: 'Desserts', href: './error.html'},
            { text: 'Drinks', href: './error.html'}
        ]
    },
    {
        title: 'Contact',
        links: [
            { text: 'hello@bunandpatty.ge', href: 'mailto:hello@bunandpatty.ge'},
            { text: 'events@bunandpatty.ge', href: 'mailto:events@bunandpatty.ge'},
            { text: '+995 32 255 0194', href: 'tel:+995322550194'}
        ]
    },
    {
        title: 'Follow',
        links: [
            { text: 'Instagram', href: 'https://instagram.com/', external: true},
            { text: 'Newsleter', href: './error.html'}
        ]
    },
    
]

const footer_link_wrapper = document.createElement('div')
footer_link_wrapper.setAttribute('class', 'footer-link-wrapper')

function footerLink(container, data) {
    const grid = document.createElement('div')
    grid.className = 'footer_link-grid'

    data.forEach((column) => {
        const col = document.createElement('div')
        col.setAttribute('class', 'footer_link-col')

        const linkHeading = document.createElement('p')
        linkHeading.setAttribute('class', 'footer_link-title')
        linkHeading.textContent = column.title

        const list = document.createElement('ul')
        list.setAttribute('class', 'footer_link-list')


        column.links.forEach((link) => {
            const li = document.createElement('li')
            const a = document.createElement('a')
            a.href = link.href
            a.textContent = link.text

            if (link.external) {
                a.target = '_blank'
            }
            
            li.appendChild(a)
            list.appendChild(li)
        })

        col.append(linkHeading, list)
        grid.appendChild(col)
    })

    container.appendChild(grid)
}


// ? footer logo
const footer_logo = document.createElement('p')
footer_logo.setAttribute('class', 'footer-logo')
footer_logo.innerHTML = 'bun <span class="footer-logo_span">&</span> patty'


// ? footer bar
const footer_bar_wraper = document.createElement('div')
footer_bar_wraper.setAttribute('class', 'footer-bar-wrapper')

const footer_bar_copyright = document.createElement('p')
footer_bar_copyright.innerHTML = '© 2026 BUN & PATTY BURGER BAR · ALL RIGHTS RESERVED · INDEPENDENT TBILISI KITCHEN · BUILT BY <a href="https://github.com/Georgetsn29" target="_blank" class="footer_bar_copyright_link">GIORGI</a>'

const footer_bar_utility = document.createElement('p')
footer_bar_utility.textContent = 'Prices in Georgian lari'


footer.append(footer_head_wrapper, footer_logo, footer_bar_wraper)
footer_head_wrapper.append(footer_head_content, footer_link_wrapper)
footer_head_content.append(footer_title, footer_btn_wrapper)
footer_btn_wrapper.append(footer_btn1, footer_btn2)
footerLink(footer_link_wrapper, footer_link_data)
footer_bar_wraper.append(footer_bar_copyright, footer_bar_utility)