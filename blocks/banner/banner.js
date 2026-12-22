/* Row 1: heading, text, links | optional image */
export default function decorate(block) {
  const [content, media] = [...block.firstElementChild.children];
  content.classList.add('banner-content');
  if (media) {
    if (media.querySelector('picture, img')) media.classList.add('banner-media');
    else media.remove();
  }
}
