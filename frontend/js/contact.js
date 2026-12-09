import { locations, isOpen } from './data/locations.js';

document.getElementById('contact-hours').innerHTML = locations
  .map(
    (location) => `
    <tr>
      <td class="contact-kitchenCell"><a href="location.html">${location.name.toUpperCase()}</a></td>
      <td>${location.hoursWeekday}</td>
      <td>${location.hoursWeekend}</td>
      <td class="${isOpen(location) ? 'contact-open' : 'contact-closed'}">${isOpen(location) ? 'Open' : 'Closed'}</td>
    </tr>`
  )
  .join('');

const form = document.getElementById('contact-form');
const sent = document.getElementById('contact-sent');

function showError(input, message) {
  const errorText = input.parentElement.querySelector('.contact-error');
  input.classList.toggle('contact-inputError', message !== '');
  errorText.textContent = message;
  errorText.hidden = message === '';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = form.elements.name;
  const email = form.elements.email;
  const message = form.elements.message;
  let isValid = true;

  if (name.value.trim() === '') {
    showError(name, 'Full name is required');
    isValid = false;
  } else {
    showError(name, '');
  }

  if (!email.value.includes('@')) {
    showError(email, 'Valid email is required');
    isValid = false;
  } else {
    showError(email, '');
  }

  if (message.value.trim().length < 10) {
    showError(message, 'Please write at least 10 characters');
    isValid = false;
  } else {
    showError(message, '');
  }

  if (!isValid) return;

  form.reset();
  form.hidden = true;
  sent.hidden = false;
});

document.getElementById('contact-again').addEventListener('click', () => {
  sent.hidden = true;
  form.hidden = false;
});
