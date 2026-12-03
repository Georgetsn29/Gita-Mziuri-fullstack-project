const linksData =[
    {
        href: './menu.html',
        subtitle: '01',
        title: 'menu',
        desc: 'Burgers, sides, sauces, deserts and drinks.'
    },
    {
        href: './location.html',
        subtitle: '02',
        title: 'location',
        desc: 'Vera, Vake, Sololaki and Nutsubidze.'
    },
    {
        href: './trackOrder.html',
        subtitle: '03',
        title: 'track order',
        desc: 'Check where your pickup or courier order is.'
    },
    {
        href: './contact.html',
        subtitle: '04',
        title: 'contact',
        desc: 'hello@bunandpatty.ge · +995 32 255 0194'
    }
]

function createEl(tag, className, text) {
    const el = document.createElement(tag)
    if (className) el.className = className
    if (text) el.textContent = text

    return el
}

const errorLinksContainer = document.querySelector('.error-links')
const fragment = document.createDocumentFragment()

linksData.forEach((item) => {
    const link = createEl('a', 'error-links-item')
    link.href = item.href

    const subtitle = createEl('p', 'error-link-item-subtitle', item.subtitle)

    const txtWrapper = createEl('div', 'error-link-item-txt-wrapper')
    const title = createEl('p', 'error-link-item-title', item.title)
    const arrow = document.createElement('p')
    arrow.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.25" stroke-linecap="square"></path></svg>'
    txtWrapper.append(title, arrow)

    const desc = createEl('p', 'error-link-item-desc', item.desc)

    link.append(subtitle, txtWrapper, desc)
    fragment.appendChild(link)
})

errorLinksContainer.appendChild(fragment)