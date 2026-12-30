(() => {
  const review = document.getElementById('l4-review');
  const form = document.getElementById('l4-review-form');
  const items = Array.from(form.querySelectorAll('.l4-quiz-item'));
  const scoreText = document.getElementById('l4-review-score');
  let score = 0, answered = 0;
  function updateScore() {
    scoreText.textContent = 'Score: ' + score + ' / ' + items.length + ' · Answered: ' + answered + ' / ' + items.length;
  }
  items.forEach(item => {
    const inputs = Array.from(item.querySelectorAll('input'));
    item.addEventListener('change', event => {
      if (!event.target.matches('input') || item.dataset.answered === 'true') return;
      item.dataset.answered = 'true';
      answered++;
      const right = event.target.value === item.dataset.answer;
      if (right) score++;
      inputs.forEach(input => { input.disabled = true; });
      item.querySelector('.l4-quiz-status').textContent = right ? 'Correct.' : 'Incorrect. Correct answer: ' + item.dataset.answer + '.';
      item.querySelector('.l4-quiz-feedback').hidden = false;
      updateScore();
    });
  });
  form.addEventListener('reset', () => {
    score = 0;
    answered = 0;
    items.forEach(item => {
      delete item.dataset.answered;
      item.querySelectorAll('input').forEach(input => { input.disabled = false; });
      item.querySelector('.l4-quiz-feedback').hidden = true;
      item.querySelector('.l4-quiz-status').textContent = '';
    });
    updateScore();
  });
  review.hidden = false;
})();
