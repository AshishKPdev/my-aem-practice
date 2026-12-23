import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

export default async function decorate(block) {
  const meta = getMetadata('footer');
  const path = meta ? new URL(meta, window.location).pathname : '/footer';
  const fragment = await loadFragment(path);
  block.textContent = '';
  if (fragment) block.append(...fragment.children);
}
