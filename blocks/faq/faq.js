function createItem(question, answer) {
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = question;
  details.append(summary, answer);
  return details;
}

export default async function decorate(block) {
  const link = block.querySelector('a[href$=".json"]');
  let items = [];

  if (link) {
    // Dynamic: data JSON se
    const response = await fetch(new URL(link.href).pathname);
    if (!response.ok) {
      block.textContent = 'FAQ load nahi ho paya.';
      return;
    }
    const { data } = await response.json();
      items = data.map((row) => {
      const answer = document.createElement('div');
      answer.textContent = row.answer || row.Answer;
      return createItem(row.question || row.Question, answer);
    });
  } else {
    // Authorable: data page ki rows se
    items = [...block.children]
      .filter((row) => row.children.length > 1)
      .map((row) => createItem(row.children[0].textContent.trim(), row.children[1]));
  }

  block.replaceChildren(...items);
  if (block.classList.contains('open-first') && items[0]) items[0].open = true;
}