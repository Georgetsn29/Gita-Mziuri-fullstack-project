const hero = document.querySelector('.hero')
const hero_media = document.querySelector('.hero-media')

function createEl(tag, className, text) {
    const el = document.createElement(tag)
    if (className) el.className = className
    if (text) el.innerHTML = text

    return el
}

const subtitle = createEl('p', 'hero-subtitle', 'Our kitchen · Vera, Tbilisi')

const hero_txt_wrapper = createEl('div', 'hero-txt-wrapper')
const title = createEl('h1', 'hero-title', 'built around <br> one plancha<span>.</span>')
const desc = createEl('p', 'hero-desc', 'We opened with one idea: a burger is only as good as its crust. Everything else — the beef, the bread, the sauces — is built to serve that first fifteen seconds on hot steel.')

const img = document.createElement('img')
img.src = '../assets/about-burger.webp'
img.className = 'hero-img'

const img_desc_wrapper = createEl('div', 'img-desc-wrapper')
const img_desc = createEl('p', 'hero-subtitle', 'fig. 01 - the plancha at vera, barnovi st.')

hero.append(subtitle, hero_txt_wrapper)
hero_txt_wrapper.append(title, desc)
hero_media.append(img, img_desc_wrapper)
img_desc_wrapper.appendChild(img_desc)