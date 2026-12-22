/* One row per testimonial: quote | name */
export default function decorate(block) {
  const slides = [...block.children];
  let current = 0;
  const status = document.createElement('span');
  status.setAttribute('aria-live', 'polite');

  const show = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    status.textContent = `${current + 1} / ${slides.length}`;
  };

  const button = (text, step) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = text;
    el.addEventListener('click', () => show(current + step));
    return el;
  };

  if (slides.length > 1) {
    const controls = document.createElement('div');
    controls.className = 'testimonials-controls';
    controls.append(button('Previous', -1), status, button('Next', 1));
    block.append(controls);
  }
  show(0);
}
