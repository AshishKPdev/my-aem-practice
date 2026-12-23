/* Block content: a link to a sheet (.json) with title, category, description, link, image */
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

const safeUrl = (value) => {
  if (!value) return '';
  const url = new URL(value, window.location.href);
  return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
};

/* "Title" and "title" both work */
const lowerKeys = (row) => Object.fromEntries(
  Object.entries(row).map(([key, value]) => [key.trim().toLowerCase(), value]),
);

function card(item) {
  const li = el('li');
  const image = safeUrl(item.image);
  if (image) {
    const img = el('img');
    img.src = image;
    img.alt = '';
    img.loading = 'lazy';
    li.append(img);
  }
  li.append(el('span', 'courses-tag', item.category), el('h3', '', item.title), el('p', '', item.description));
  const href = safeUrl(item.link);
  if (href) {
    const a = el('a', '', 'Aur padhein');
    a.href = href;
    a.setAttribute('aria-label', `Aur padhein: ${item.title}`);
    li.append(a);
  }
  return li;
}

export default async function decorate(block) {
  const source = block.querySelector('a[href*=".json"]');
  let items;
  try {
    const response = await fetch(new URL(source.href).pathname);
    if (!response.ok) throw new Error(response.status);
    items = (await response.json()).data.map(lowerKeys).filter((item) => item.title);
  } catch (error) {
    block.textContent = 'Courses load nahi ho paye. Sheet ka Preview/Publish check karein.';
    return;
  }

  const search = el('input');
  search.type = 'search';
  search.placeholder = 'Course dhoondhein';
  search.setAttribute('aria-label', search.placeholder);
  const filters = el('div', 'courses-filters');
  const list = el('ul');
  const status = el('p', 'courses-status');
  status.setAttribute('aria-live', 'polite');
  let category = 'All';

  const render = () => {
    const term = search.value.trim().toLowerCase();
    const found = items.filter((item) => (category === 'All' || item.category === category)
      && `${item.title} ${item.description}`.toLowerCase().includes(term));
    list.replaceChildren(...found.map(card));
    status.textContent = `${found.length} course mile`;
  };

  const names = ['All', ...new Set(items.map((item) => item.category).filter(Boolean))];
  names.forEach((name) => {
    const button = el('button', '', name);
    button.type = 'button';
    button.setAttribute('aria-pressed', String(name === category));
    button.addEventListener('click', () => {
      category = name;
      [...filters.children].forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      render();
    });
    filters.append(button);
  });

  search.addEventListener('input', render);
  block.replaceChildren(search, filters, status, list);
  render();
}
