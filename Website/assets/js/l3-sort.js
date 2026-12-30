
(() => {
  const tasks = [
    ['Create datasets', 'Data science'],
    ['Train employees', 'Employee productivity'],
    ['Summarize research', 'Research'],
    ['Design systems', 'Developer'],
    ['Spot anomalies in data', 'Data science'],
    ['Onboard employees', 'Employee productivity'],
    ['Recall past events', 'Research'],
    ['Write code', 'Developer'],
    ['Underwrite', 'Employee productivity'],
    ['Generate visualizations', 'Data science'],
    ['Log bugs', 'Developer'],
    ['Point researchers towards useful lines of thinking', 'Research'],
    ['Verify claims', 'Employee productivity'],
    ['Create tickets', 'Developer'],
    ['Process returns', 'Employee productivity'],
    ['Debug', 'Developer']
  ];
  const round = document.getElementById('l3-sort-round');
  const result = document.getElementById('l3-sort-result');
  const count = document.getElementById('l3-sort-count');
  const task = document.getElementById('l3-sort-task');
  const choices = [...document.querySelectorAll('#l3-sort-choices button')];
  const feedback = document.getElementById('l3-sort-feedback');
  const next = document.getElementById('l3-sort-next');
  const replay = document.getElementById('l3-sort-replay');
  let order, position, score, answered;
  function showTask() {
    answered = false;
    count.textContent = 'Task ' + (position + 1) + ' of ' + tasks.length;
    task.textContent = order[position][0];
    feedback.textContent = '';
    next.hidden = true;
    choices.forEach(button => { button.disabled = false; });
  }
  function start() {
    order = tasks.slice();
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    position = 0;
    score = 0;
    round.hidden = false;
    result.hidden = true;
    showTask();
  }
  choices.forEach(button => button.addEventListener('click', () => {
    if (answered) return;
    answered = true;
    const correct = order[position][1];
    const right = button.dataset.area === correct;
    if (right) score++;
    feedback.textContent = right ? 'Right. ' + correct + '.' : 'Wrong. The answer is ' + correct + '.';
    choices.forEach(choice => { choice.disabled = true; });
    next.hidden = false;
    next.focus();
  }));
  next.addEventListener('click', () => {
    if (!answered) return;
    position++;
    if (position === tasks.length) {
      round.hidden = true;
      result.hidden = false;
      document.getElementById('l3-sort-score').textContent = 'Score: ' + score + ' / ' + tasks.length;
      replay.focus();
    } else {
      showTask();
      task.focus();
    }
  });
  replay.addEventListener('click', () => { start(); task.focus(); });
  start();
})();
