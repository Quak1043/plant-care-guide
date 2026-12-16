document.querySelector('#lookup').oninput = e => {
  const query = e.target.value.trim().toLowerCase();
  for (const card of document.querySelectorAll('#entries article')) {
    card.hidden = !card.textContent.toLowerCase().includes(query);
  }
};
