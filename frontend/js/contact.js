// ? right side 
const contact_right = document.querySelector('.contact_right')

function contactForm() {
    const formTitle = document.createElement('p')
    formTitle.className = 'form-title'
    formTitle.textContent = 'send us a note'

    const formDesc = document.createElement('p')
    formDesc.className = 'form-desc'
    formDesc.textContent = 'Read daily by our kitchen and floor managers'

    const form = document.createElement('form')
    form.action = ''
    form.className = 'form'

    function formField({ labelText, tag = 'input', type, name, id, placeholder }) {
        const label = document.createElement('label')
        if (id) label.htmlFor = id
        label.textContent = labelText

        const field = document.createElement(tag)
        if (type) field.type = type
        if (name !== undefined) field.name = name
        if (id !== undefined) field.id = id
        if (placeholder) field.placeholder = placeholder

        form.append(label, field)
    }

    formField({
        labelText: 'full name',
        type: 'text',
        name: 'name',
        id: 'name',
        placeholder: 'Giorgi Tsnobiladze'
    })

    formField({
        labelText: 'email',
        type: 'email',
        name: 'email',
        id: 'email',
        placeholder: 'giorgi@domain.ge'
    })

    formField({
        labelText: 'phone (optional)',
        type: 'tel',
        name: 'phone',
        id: 'phone',
        placeholder: '+995 599 00 00 00'
    })

    const textarea_label = document.createElement('label')
    textarea_label.htmlFor = 'textarea'
    textarea_label.textContent = 'message'
    textarea_label.className = 'textarea-label'

    const textarea = document.createElement('textarea')
    textarea.className = 'textarea'
    textarea.name = 'textarea'
    textarea.id = 'textarea'
    textarea.placeholder = 'Party size, date, any dietary notes...'


    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.name = ''
    checkbox.id = ''
    checkbox.className = 'checkbox'

    const checkbox_wrapper = document.createElement('div')
    checkbox_wrapper.className = 'checkbox-wrapper'

    const checkboxLabel = document.createElement('label');
    checkboxLabel.htmlFor = 'weekly-notes';
    checkboxLabel.textContent = 'Send me the weekly kitchen notes';

    const button = document.createElement('button')
    button.innerHTML = 'send message <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.25" stroke-linecap="square"></path></svg>'
    button.className = 'btn'

    form.append(textarea_label, textarea, checkbox_wrapper, button)
    checkbox_wrapper.append(checkbox, checkboxLabel)
    contact_right.append(formTitle, formDesc, form)
}

// ? right kitchen hours

const hoursData = [
    {
        kitchen: 'vera',
        monThu: '11:30 - 23:00',
        friSun: '11:00 - 00:00'
    },
    {
        kitchen: 'vake',
        monThu: '11:30 - 23:00',
        friSun: '11:00 - 00:00'
    },
    {
        kitchen: 'sololaki',
        monThu: '11:30 - 23:00',
        friSun: '11:00 - 00:00'
    }
];

function parseTimeToMinutes(timeStr) {
    const [hours, minutes] = timeStr.trim().split(':').map(Number);
    return hours * 60 + minutes;
}

function getKitchenStatus(rangeStr, now = new Date()) {
    const [startStr, endStr] = rangeStr.split('-');
    const startMinutes = parseTimeToMinutes(startStr);
    let endMinutes = parseTimeToMinutes(endStr);

    if (endMinutes === 0) {
        endMinutes = 24 * 60;
    }

    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    return currentMinutes >= startMinutes && currentMinutes < endMinutes ? 'open' : 'closed';
}

function kitchenHoursFunction(hours = hoursData) {
    if (!contactLeft) return;

    const container = document.createElement('div');
    container.className = 'kitchen-hours';

    const titleEl = document.createElement('p');
    titleEl.className = 'kitchen-hours_title';
    titleEl.textContent = 'kitchen hours';

    const headerRow = document.createElement('div');
    headerRow.className = 'kitchen-hours-item-title';

    ['kitchen', 'mon-thu', 'fri-sun', 'status'].forEach((headingText) => {
        const headingEl = document.createElement('p');
        headingEl.textContent = headingText;
        headerRow.appendChild(headingEl);
    });

    container.append(titleEl, headerRow);

    const now = new Date();
    const day = now.getDay();
    const isWeekend = day === 0 || day >= 5;

    hours.forEach(({ kitchen, monThu, friSun }) => {
        const row = document.createElement('div');
        row.className = 'kitchen-hours-item';

        const kitchenEl = document.createElement('p');
        kitchenEl.className = 'kitchen-hours-item-strong';
        kitchenEl.textContent = kitchen;

        const monThuEl = document.createElement('p');
        monThuEl.textContent = monThu;

        const friSunEl = document.createElement('p');
        friSunEl.textContent = friSun;

        const activeRange = isWeekend ? friSun : monThu;
        const status = getKitchenStatus(activeRange, now);

        const statusEl = document.createElement('p');
        statusEl.className = `kitchen-hours-status ${status === 'open' ? 'is-open' : 'is-closed'}`;
        statusEl.textContent = status;

        row.append(kitchenEl, monThuEl, friSunEl, statusEl);
        container.appendChild(row);
    });

    contactLeft.appendChild(container);
}




// ? left side
const contactLeft = document.querySelector('.contact_left');


function contactLeftFunction(items = []) {

    const obj = [
        {
            href: 'tel:+995322550194',
            title: 'call the kitchen',
            subtitle: 'Orders in progress · fastest',
            mainText: '+995 32 255 0194'
        },
        {
            href: 'mailto:hello@bunandpatty.ge',
            title: 'general',
            subtitle: 'Feedback, questions, allergies',
            mainText: 'hello@bunandpatty.ge'
        },
        {
            href: 'mailto:events@bunandpatty.ge',
            title: 'events & catering',
            subtitle: 'Buyout, office lunches, parties',
            mainText: 'events@bunandpatty.ge'
        },
        {
            href: 'mailto:press@bunandpatty.ge',
            title: 'press',
            subtitle: 'Interviews and images',
            mainText: 'press@bunandpatty.ge'
        }
    ]

function contactCard({ href, title, subtitle, mainText }) {
    const link = document.createElement('a')
    link.href = href
    link.className = 'contact-info'

    const textGroup = document.createElement('div')
    textGroup.className = 'contact-info-text'

    const titleEl = document.createElement('p')
    titleEl.className = 'contact-info-text_title contact-info-text_title-orange'
    titleEl.textContent = title

    const subtitleEl = document.createElement('p')
    subtitleEl.className = 'contact-info-text_title contact-info-text_title_bottom'
    subtitleEl.textContent = subtitle

    textGroup.append(titleEl, subtitleEl)

    const mainWrapper = document.createElement('div')
    const mainEl = document.createElement('p')
    mainEl.className = 'contact-info-main-text'
    mainEl.textContent = mainText
    mainWrapper.appendChild(mainEl)

    const arrow = document.createElement('p')
    arrow.innerHTML = '<svg class="contact_arrow" width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.25" stroke-linecap="square"></path></svg>'
    link.appendChild(arrow)

    link.append(textGroup, mainWrapper)
    return link
}

const contactCardRender = items.length ? items : obj
contactCardRender.forEach((item) => {
    contactLeft.appendChild(contactCard(item))
})

}


contactLeftFunction()
kitchenHoursFunction();
contactForm()
