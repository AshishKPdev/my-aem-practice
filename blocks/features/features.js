import { createOptimizedPicture } from '../../scripts/aem.js';

/* One row per feature: optional image | heading and text */
export default function decorate(block) {
  const list = document.createElement('ul');
  [...block.children].forEach((row) => {
    const item = document.createElement('li');
    item.append(...[...row.children].filter((cell) => cell.textContent.trim() || cell.querySelector('img')));
    list.append(item);
  });
  list.querySelectorAll('picture > img').forEach((img) => {
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
  block.replaceChildren(list);
}
