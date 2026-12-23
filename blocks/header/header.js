import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

export default async function decorate(block) {
  const meta = getMetadata('nav');
  const path = meta ? new URL(meta, window.location).pathname : '/nav';
  const fragment = await loadFragment(path);
  block.textContent = '';
  if (!fragment) return;

  const nav = document.createElement('nav');
  const brand = document.createElement('a');
  brand.className = 'header-brand';
  brand.href = '/demo';
  brand.textContent = fragment.querySelector('p')?.textContent.trim() || 'Home';

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'header-toggle';
  toggle.textContent = 'Menu';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
  });

  nav.append(brand, toggle);
  const list = fragment.querySelector('ul');
  if (list) nav.append(list);
  block.append(nav);
}
