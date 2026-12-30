(() => {
  const game = document.getElementById('l4-command-game');
  const commands = Array.from(document.querySelectorAll('#section-1 tbody tr td:nth-child(2) code'), code => code.textContent);
  const choices = document.getElementById('l4-command-choices');
  const list = document.getElementById('l4-command-order');
  const answer = document.getElementById('l4-command-answer');
  const feedback = document.getElementById('l4-command-feedback');
  let order = [];
  function render() {
    list.replaceChildren();
    order.forEach((id, position) => {
      const item = document.createElement('li');
      const text = document.createElement('code');
      text.textContent = commands[id];
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + commands[id]);
      remove.addEventListener('click', () => {
        order.splice(position, 1);
        feedback.textContent = '';
        answer.hidden = true;
        render();
        choices.querySelector('[data-command="' + id + '"]').focus();
      });
      item.append(text, ' ', remove);
      list.append(item);
    });
    choices.querySelectorAll('button').forEach(button => {
      button.disabled = order.includes(Number(button.dataset.command));
    });
  }
  function reset() {
    order = [];
    choices.replaceChildren();
    const shuffled = commands.map((_, i) => i);
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    shuffled.forEach(id => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.command = String(id);
      button.textContent = commands[id];
      button.addEventListener('click', () => {
        order.push(id);
        feedback.textContent = '';
        answer.hidden = true;
        render();
      });
      choices.append(button);
    });
    feedback.textContent = '';
    answer.hidden = true;
    render();
  }
  document.getElementById('l4-command-check').addEventListener('click', () => {
    if (order.length !== commands.length) {
      feedback.textContent = 'Add all ' + commands.length + ' commands first.';
    } else {
      const correct = order.filter((id, position) => id === position).length;
      feedback.textContent = correct === commands.length ? 'Correct. All commands are in order.' : correct + ' of ' + commands.length + ' commands are in the right position. Remove commands to reorder them.';
    }
  });
  document.getElementById('l4-command-reset').addEventListener('click', reset);
  document.getElementById('l4-command-show').addEventListener('click', () => {
    answer.replaceChildren();
    commands.forEach(command => {
      const item = document.createElement('li');
      const code = document.createElement('code');
      code.textContent = command;
      item.append(code);
      answer.append(item);
    });
    answer.hidden = false;
  });
  reset();
  game.hidden = false;
})();
