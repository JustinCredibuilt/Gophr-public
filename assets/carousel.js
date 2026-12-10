(() => {
  const track = document.getElementById('screen-track');
  if (!track) return;
  const slides = Array.from(track.children);
  const controls = track.nextElementSibling;
  const [previous, next] = controls.querySelectorAll('button');
  const position = controls.querySelector('.screen-position');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const offsets = () => slides.map(slide => slide.offsetLeft - slides[0].offsetLeft);
  const limit = () => track.scrollWidth - track.clientWidth;

  function update() {
    const atStart = track.scrollLeft <= 2;
    const atEnd = track.scrollLeft >= limit() - 2;
    const start = track.scrollLeft;
    const end = start + track.clientWidth;
    const visible = offsets().map((left, i) => ({left, i})).filter(({left, i}) =>
      Math.min(end, left + slides[i].offsetWidth) - Math.max(start, left) > slides[i].offsetWidth / 2);
    previous.setAttribute('aria-disabled', String(atStart));
    next.setAttribute('aria-disabled', String(atEnd));
    if (visible.length) {
      const first = visible[0].i + 1;
      const last = visible[visible.length - 1].i + 1;
      const label = (first === last ? first : first + '–' + last) + ' of ' + slides.length;
      if (position.textContent !== label) position.textContent = label;
    }
  }

  let target = null;
  let timer;
  function go(direction) {
    const current = target === null ? track.scrollLeft : target;
    const stops = [...new Set(offsets().map(left => Math.min(left, limit())))];
    const available = stops.filter(left => direction > 0 ? left > current + 2 : left < current - 2);
    if (!available.length) return;
    target = direction > 0 ? available[0] : available[available.length - 1];
    track.scrollTo({left: target, behavior: reducedMotion.matches ? 'auto' : 'smooth'});
  }
  function settle() {
    clearTimeout(timer);
    timer = setTimeout(() => { target = null; update(); }, 140);
  }
  previous.addEventListener('click', () => { go(-1); settle(); });
  next.addEventListener('click', () => { go(1); settle(); });
  track.addEventListener('scroll', settle, {passive: true});
  track.addEventListener('pointerdown', () => { target = null; }, {passive: true});
  track.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    go(event.key === 'ArrowRight' ? 1 : -1);
    settle();
  });
  window.addEventListener('resize', () => { target = null; update(); });
  controls.hidden = false;
  update();
})();
