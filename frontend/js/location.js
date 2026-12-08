const locationsData = [
    {
        number: '01',
        badge: 'flagship',
        name: 'vera',
        image: '../assets/about-burger.webp',
        address: '24 Barnovi St, Tbilisi 0179',
        directionsNote: '5 min walk from Rustaveli Metro (Red Line)',
        phoneDisplay: '+995 32 255 0194',
        phoneHref: 'tel:+995322550194',
        schedule: {
            monThu: { open: '11:30', close: '23:00' },
            friSun: { open: '11:00', close: '00:00' }
        },
        additionals: ['Garden courtyard', 'Show griddle', 'Craft beer'],
        orderHref: '../pages/error.html',
        directionsHref: 'https://maps.app.goo.gl/xetmwJJSbXEeZ2t59',
        mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d989.7741620001191!2d44.78142606899984!3d41.70748282474324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40440d0070e9377d%3A0xe7f3740ba30518c8!2sMITI%20Greek%20Taverna!5e0!3m2!1sen!2sge!4v1796714405797!5m2!1sen!2sge',
        isActive: true
    },
    {
        number: '02',
        badge: null,
        name: 'vake',
        image: '../assets/location-soho-cast-iron.jpg',
        address: '49 Irakli Abashidze St, Tbilisi 0162',
        directionsNote: 'Steps from Vake Park · Bus 301, 307, 345',
        phoneDisplay: '+995 32 255 0218',
        phoneHref: 'tel:+995322550218',
        schedule: {
            monThu: { open: '12:30', close: '23:30' },
            friSun: { open: '11:30', close: '00:00' }
        },
        additionals: ['Late-night kitchen', 'Full bar'],
        orderHref: '../pages/error.html',
        directionsHref: 'https://maps.app.goo.gl/aL22jJr5mv8i629x6',
        mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233.54424617774515!2d44.754895149189174!3d41.710610079350204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x404473377f46b383%3A0x1eb01452055a4675!2sIlo%20Mosashvili%20St%2013%2C%20T'bilisi!5e0!3m2!1sen!2sge!4v1796714527870!5m2!1sen!2sge",
        isActive: false
    }
];

const container = document.querySelector('.location-main__aboutLocation');
const mapIframe = document.querySelector('#location-map') || document.querySelector('.location-main__map iframe');

function parseMinutes(timeStr) {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
}

function getTbilisiNow() {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Tbilisi',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    }).formatToParts(new Date());

    const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

    return {
        day: dayMap[map.weekday],
        minutes: (Number(map.hour) % 24) * 60 + Number(map.minute)
    };
}

function getScheduleForDay(schedule, dayIndex) {
    const isWeekend = dayIndex === 0 || dayIndex === 5 || dayIndex === 6;
    return isWeekend ? schedule.friSun : schedule.monThu;
}

function getKitchenStatus(schedule) {
    const { day, minutes } = getTbilisiNow();
    const todayHours = getScheduleForDay(schedule, day);
    const openMins = parseMinutes(todayHours.open);
    const closeMins = todayHours.close === '00:00' ? 1440 : parseMinutes(todayHours.close);

    if (minutes >= openMins && minutes < closeMins) {
        return {
            isOpen: true,
            text: `Open now · until ${todayHours.close}`,
            className: 'open'
        };
    }

    const nextOpenTime =
        minutes < openMins
            ? todayHours.open
            : getScheduleForDay(schedule, (day + 1) % 7).open;

    return {
        isOpen: false,
        text: `Closed · opens ${nextOpenTime}`,
        className: 'closed'
    };
}
function createEl(tag, className, textContent) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (textContent !== undefined) el.textContent = textContent;
    return el;
}

function syncMapWithItem(activeItem) {
    const mapSrc = activeItem?.dataset.mapSrc;
    if (mapIframe && mapSrc && mapIframe.src !== mapSrc) {
        mapIframe.src = mapSrc;
    }
}

function setActiveLocation(activeItem) {
    container.querySelectorAll('.location-main__aboutLocation__item').forEach(otherItem => {
        otherItem.classList.remove('item-active');
        otherItem
            .querySelector('.location-main__aboutLocation__item__btn__orderFrom')
            ?.classList.remove('btn-active');
    });

    activeItem.classList.add('item-active');
    activeItem
        .querySelector('.location-main__aboutLocation__item__btn__orderFrom')
        ?.classList.add('btn-active');

    syncMapWithItem(activeItem);
}

function renderLocations(locations) {
    container.innerHTML = '';

    locations.forEach(loc => {
        const item = createEl('div', 'location-main__aboutLocation__item');
        if (loc.isActive) item.classList.add('item-active');
        item.dataset.mapSrc = loc.mapSrc;

        const hero = createEl('div', 'location-main__aboutLocation__item__hero');
        const img = createEl('img');
        img.src = loc.image;
        img.alt = '';

        const heroTxt = createEl('div', 'location-main__aboutLocation__item__hero__txt');
        const subWrapper = createEl('div', 'item__hero__txt-subWrapper');
        subWrapper.appendChild(createEl('p', 'item__hero__txt-subtitle', loc.number));

        if (loc.badge) {
            subWrapper.appendChild(createEl('p', 'item__hero__txt-active', loc.badge));
        }

        const titleBtn = createEl('button', 'item__hero-title', loc.name);

        const statusInfo = getKitchenStatus(loc.schedule);
        const openStatus = createEl('p', 'item__hero-open', statusInfo.text);
        if (statusInfo.className) {
            openStatus.classList.add(statusInfo.className);
        }

        heroTxt.append(subWrapper, titleBtn, openStatus);
        hero.append(img, heroTxt);

        const content = createEl('div', 'location-main__aboutLocation__item__contnet');
        content.appendChild(createEl('p', 'item__contnet-title', loc.address));
        content.appendChild(createEl('p', 'item__contnet-desc', loc.directionsNote));

        const phoneLink = createEl('a', 'item__contnet-num', loc.phoneDisplay);
        phoneLink.href = loc.phoneHref;
        content.appendChild(phoneLink);

        const timeWrapper = createEl('div', 'item__content-timeWrapper');
        const hourRows = [
            { days: 'MON-THU', time: `${loc.schedule.monThu.open} - ${loc.schedule.monThu.close}` },
            { days: 'FRI-SUN', time: `${loc.schedule.friSun.open} - ${loc.schedule.friSun.close}` }
        ];
        hourRows.forEach(slot => {
            const p = createEl('p', 'item__content-timeWrapper-item');
            const span = createEl('span', '', slot.days);
            p.append(span, ` ${slot.time}`);
            timeWrapper.appendChild(p);
        });
        content.appendChild(timeWrapper);

        const additionalsWrapper = createEl('div', 'item__contnet-aditionals');
        loc.additionals.forEach(tag => {
            additionalsWrapper.appendChild(createEl('p', 'item__contnet-aditionals-item', tag));
        });
        content.appendChild(additionalsWrapper);

        const btnWrapper = createEl('div', 'location-main__aboutLocation__item__btn');

        const orderBtn = createEl(
            'a',
            'location-main__aboutLocation__item__btn__orderFrom',
            `order from ${loc.name} →`
        );
        orderBtn.href = loc.orderHref;
        if (loc.isActive) orderBtn.classList.add('btn-active');

        const dirBtn = createEl(
            'a',
            'location-main__aboutLocation__item__btn__dir',
            'directions →'
        );
        dirBtn.href = loc.directionsHref;
        if (loc.directionsHref) dirBtn.target = '_blank';

        btnWrapper.append(orderBtn, dirBtn);

        item.append(hero, content, btnWrapper);
        container.appendChild(item);

        titleBtn.addEventListener('click', () => {
            setActiveLocation(item);
        });
    });

    const initialActive =
        container.querySelector('.location-main__aboutLocation__item.item-active') ||
        container.querySelector('.location-main__aboutLocation__item');
    syncMapWithItem(initialActive);
}

renderLocations(locationsData);