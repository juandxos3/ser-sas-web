/* Control explícito del movimiento del carrusel de clientes. */
(() => {
  const section = document.querySelector('.clients-slider-section');
  if (!section) return;
  const controls = section.querySelector('.clients-carousel-controls');
  const button = controls?.querySelector('button');
  const wrapper = section.querySelector('.slider-wrapper');
  const track = section.querySelector('.logos-track');
  if (!button || !wrapper || !track) return;

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = false;
  const setPlaying = (next) => {
    playing = next;
    section.classList.toggle('ser-carousel-playing', playing);
    section.classList.toggle('ser-carousel-paused', !playing);
    button.textContent = playing ? 'Pausar carrusel' : 'Reproducir carrusel';
    if (playing) wrapper.scrollLeft = 0;
  };
  button.addEventListener('click', () => setPlaying(!playing));
  motionPreference.addEventListener('change', () => setPlaying(!motionPreference.matches));
  setPlaying(!motionPreference.matches);
  controls.hidden = false;
})();
