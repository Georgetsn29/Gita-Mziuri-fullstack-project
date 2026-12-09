// Our kitchens in Tbilisi.
// map: Google Maps embed link (Google Maps → Share → "Embed a map" → copy the src="" link).

export const locations = [
  {
    id: 'vera',
    name: 'Vera',
    flagship: true,
    address: '24 Barnovi St, Tbilisi 0179',
    phone: '+995 32 255 0194',
    hoursWeekday: '11:30 – 23:00',
    hoursWeekend: '11:00 – 00:00',
    transit: '5 min walk from Rustaveli Metro Station',
    image: 'images/location-vera.jpg',
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d989.7741620001191!2d44.78142606899984!3d41.70748282474324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40440d0070e9377d%3A0xe7f3740ba30518c8!2sMITI%20Greek%20Taverna!5e0!3m2!1sen!2sge!4v1796714405797!5m2!1sen!2sge',
  },
  {
    id: 'vake',
    name: 'Vake',
    flagship: false,
    address: '49 Irakli Abashidze St, Tbilisi 0162',
    phone: '+995 32 255 0218',
    hoursWeekday: '12:00 – 22:30',
    hoursWeekend: '11:30 – 00:00',
    transit: 'Steps from Vake Park, buses 301, 307 and 345',
    image: 'images/location-vake.jpg',
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233.54424617774515!2d44.754895149189174!3d41.710610079350204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x404473377f46b383%3A0x1eb01452055a4675!2sIlo%20Mosashvili%20St%2013%2C%20T'bilisi!5e0!3m2!1sen!2sge!4v1796714527870!5m2!1sen!2sge",
  },
  {
    id: 'sololaki',
    name: 'Sololaki',
    flagship: false,
    address: '18 Lado Asatiani St, Tbilisi 0105',
    phone: '+995 32 255 0371',
    hoursWeekday: '11:30 – 22:30',
    hoursWeekend: '11:00 – 23:00',
    transit: '3 min walk from Liberty Square Metro Station',
    image: 'images/location-sololaki.jpg',
    map: 'https://maps.google.com/maps?q=41.6912,44.8015&z=16&output=embed',
  },
  {
    id: 'nutsubidze',
    name: 'Nutsubidze',
    flagship: false,
    address: '215 Shalva Nutsubidze St, Tbilisi 0168',
    phone: '+995 32 255 0194',
    hoursWeekday: '12:00 – 22:30',
    hoursWeekend: '11:30 – 00:00',
    transit: 'Nutsubidze Slope, Vake district',
    image: 'images/location-nutsubidze.jpg',
    map: 'https://maps.google.com/maps?q=41.72575,44.71826&z=16&output=embed',
  },
];

export function isOpen(location) {
  const now = new Date();
  const day = now.getDay();
  const isWeekend = day === 0 || day === 5 || day === 6;
  const hours = isWeekend ? location.hoursWeekend : location.hoursWeekday;

  const [openTime, closeTime] = hours.split(' – ').map(toMinutes);
  let close = closeTime;
  if (close <= openTime) close += 24 * 60;

  const minutes = now.getHours() * 60 + now.getMinutes();
  return minutes >= openTime && minutes < close;
}

function toMinutes(time) {
  const [h, m] = time.split(':');
  return Number(h) * 60 + Number(m);
}
