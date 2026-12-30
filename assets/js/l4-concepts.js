(() => {
  const grid = document.getElementById('l4-concepts');
  const rows = Array.from(document.querySelectorAll('#section-1 tbody tr'));
  const buttons = Array.from(grid.querySelectorAll('button[data-concept]'));
  const name = document.getElementById('l4-concept-name');
  const description = document.getElementById('l4-concept-description');
  function select(button) {
    const cells = rows[Number(button.dataset.concept)].cells;
    name.textContent = cells[0].querySelector('strong').textContent;
    description.textContent = cells[1].textContent;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }
  buttons.forEach(button => button.addEventListener('click', () => select(button)));
  select(buttons[0]);
  grid.hidden = false;
})();
