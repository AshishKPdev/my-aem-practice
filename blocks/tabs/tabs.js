/* One row per tab: label | content */
let count = 0;

export default function decorate(block) {
  count += 1;
  const list = document.createElement('div');
  list.className = 'tabs-list';
  list.setAttribute('role', 'tablist');
  const rows = [...block.children];
  const buttons = [];

  const select = (index) => {
    rows.forEach((row, i) => {
      row.hidden = i !== index;
      buttons[i].setAttribute('aria-selected', i === index);
      buttons[i].tabIndex = i === index ? 0 : -1;
    });
  };

  rows.forEach((row, i) => {
    const [label, panel] = row.children;
    const button = document.createElement('button');
    button.type = 'button';
    button.id = `tab-${count}-${i}`;
    button.textContent = label.textContent.trim();
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', `panel-${count}-${i}`);
    button.addEventListener('click', () => select(i));
    buttons.push(button);
    list.append(button);
    row.id = `panel-${count}-${i}`;
    row.setAttribute('role', 'tabpanel');
    row.setAttribute('aria-labelledby', button.id);
    label.remove();
    if (!panel) row.textContent = '';
  });

  list.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (buttons.indexOf(e.target) + step + buttons.length) % buttons.length;
    select(next);
    buttons[next].focus();
  });

  block.prepend(list);
  select(0);
}
