const STORAGE_KEY = 'frontend-lab-3-participants';
const initialParticipants = [
  { id: 1, name: 'Мария Волкова', email: 'maria@example.com', phone: '+7 900 000-00-01', city: 'Омск' },
  { id: 2, name: 'Илья Соколов', email: 'ilya@example.com', phone: '+7 900 000-00-02', city: 'Томск' },
  { id: 3, name: 'Анна Лебедева', email: 'anna@example.com', phone: '+7 900 000-00-03', city: 'Новосибирск' },
  { id: 4, name: 'Денис Орлов', email: 'denis@example.com', phone: '+7 900 000-00-04', city: 'Барнаул' },
];

const form = document.querySelector('#participant-form');
const message = document.querySelector('#form-message');
const table = document.querySelector('#participant-table');
let participants = loadParticipants();

function loadParticipants() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : initialParticipants;
  } catch {
    return initialParticipants;
  }
}

function saveParticipants() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(participants));
}

saveParticipants();

function renderParticipants() {
  table.innerHTML = participants.map((participant) => `
    <tr>
      <td>${escapeHtml(participant.name)}</td>
      <td><a href="mailto:${escapeHtml(participant.email)}">${escapeHtml(participant.email)}</a></td>
      <td><a href="tel:${escapeHtml(participant.phone)}">${escapeHtml(participant.phone)}</a></td>
      <td>${escapeHtml(participant.city)}</td>
      <td><button class="delete-button" type="button" data-id="${participant.id}">Удалить</button></td>
    </tr>
  `).join('');
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[character]));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = [...form.querySelectorAll('input')];
  const values = Object.fromEntries(new FormData(form).entries());
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);
  let isValid = true;
  fields.forEach((field) => {
    const invalid = !field.value.trim() || (field.name === 'email' && !emailIsValid);
    field.classList.toggle('invalid', invalid);
    field.setAttribute('aria-invalid', String(invalid));
    isValid = isValid && !invalid;
  });
  if (!isValid) {
    message.style.color = '#b24848';
    message.textContent = 'Заполните все поля и проверьте адрес электронной почты.';
    return;
  }
  participants = [...participants, { id: Date.now(), ...values }];
  saveParticipants();
  renderParticipants();
  form.reset();
  fields.forEach((field) => field.classList.remove('invalid'));
  message.textContent = '';
});

table.addEventListener('click', (event) => {
  const button = event.target.closest('[data-id]');
  if (!button) return;
  participants = participants.filter((participant) => String(participant.id) !== button.dataset.id);
  saveParticipants();
  renderParticipants();
});

const slides = document.querySelector('#slides');
const originalSlides = [...slides.children];
const totalSlides = originalSlides.length;
const firstClone = originalSlides[0].cloneNode(true);
const lastClone = originalSlides[totalSlides - 1].cloneNode(true);
firstClone.setAttribute('aria-hidden', 'true');
lastClone.setAttribute('aria-hidden', 'true');
slides.prepend(lastClone);
slides.append(firstClone);
slides.style.width = `${slides.children.length * 100}%`;
slides.style.setProperty('--slide-count', slides.children.length);

let currentSlide = 1;
let isTransitioning = false;

function updatePosition() {
  const slideWidth = slides.parentElement.clientWidth;
  slides.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
}

function setSlide(index) {
  if (isTransitioning) return;
  currentSlide = index;
  isTransitioning = true;
  updatePosition();
}

slides.style.transition = 'none';
updatePosition();
slides.offsetHeight;
slides.style.transition = '';

slides.addEventListener('transitionend', (event) => {
  if (event.target !== slides || event.propertyName !== 'transform') return;
  if (currentSlide === 0) currentSlide = totalSlides;
  else if (currentSlide === totalSlides + 1) currentSlide = 1;
  else {
    isTransitioning = false;
    return;
  }
  slides.style.transition = 'none';
  updatePosition();
  slides.offsetHeight;
  slides.style.transition = '';
  isTransitioning = false;
});

document.querySelector('#prev-slide').addEventListener('click', () => setSlide(currentSlide - 1));
document.querySelector('#next-slide').addEventListener('click', () => setSlide(currentSlide + 1));
window.addEventListener('resize', () => {
  slides.style.transition = 'none';
  updatePosition();
  slides.offsetHeight;
  slides.style.transition = '';
});
setInterval(() => setSlide(currentSlide + 1), 5000);
renderParticipants();
