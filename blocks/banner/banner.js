/* One row: heading, text, link | optional image */
export default function decorate(block) {
  const [content, media] = [...block.firstElementChild.children];
  content.classList.add('banner-content');
  if (!media) return;
  if (media.querySelector('img')) media.classList.add('banner-media');
  else media.remove();
}
