const slides = [...document.querySelectorAll('.slide')];
const current = document.querySelector('#current');
const total = document.querySelector('#total');
const prev = document.querySelector('.nav-prev');
const next = document.querySelector('.nav-next');
let index = 0;

total.textContent = slides.length;

function showSlide(nextIndex) {
  slides[index].classList.remove('is-active');
  index = (nextIndex + slides.length) % slides.length;
  slides[index].classList.add('is-active');
  current.textContent = index + 1;
  document.title = `${slides[index].dataset.title} - Falha Rádio Trivia`;
}

prev.addEventListener('click', () => showSlide(index - 1));
next.addEventListener('click', () => showSlide(index + 1));

document.addEventListener('keydown', (event) => {
  if (['ArrowRight', 'PageDown', ' '].includes(event.key)) {
    event.preventDefault();
    showSlide(index + 1);
  }
  if (['ArrowLeft', 'PageUp'].includes(event.key)) {
    event.preventDefault();
    showSlide(index - 1);
  }
});
