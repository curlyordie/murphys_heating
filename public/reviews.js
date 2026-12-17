const carousel = document.querySelector('#review-carousel');
const track = carousel.querySelector('#review-images');
const slides = Array.from(track.children);

if (slides.length) {
  carousel.hidden = false;
  const controls = carousel.querySelector('.review-controls');
  const [previous, next] = controls.querySelectorAll('button');
  const counter = controls.querySelector('span');
  if (slides.length === 1) controls.remove();

  function current() {
    return Math.round(track.scrollLeft / track.clientWidth);
  }

  function move(delta) {
    const index = (current() + delta + slides.length) % slides.length;
    track.scrollTo({
      left: index * track.clientWidth,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  }

  function updateCounter() {
    counter.textContent = (current() + 1) + ' of ' + slides.length;
  }

  previous.onclick = () => move(-1);
  next.onclick = () => move(1);
  track.addEventListener('scroll', updateCounter);
  track.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  updateCounter();
}
