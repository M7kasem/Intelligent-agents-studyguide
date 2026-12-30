(() => {
  document.querySelectorAll('.l4-debug-case').forEach(card => {
    const choices = card.querySelector('.l4-debug-choices');
    const answer = card.querySelector('.l4-debug-answer');
    const feedback = card.querySelector('.l4-debug-feedback');
    const buttons = Array.from(choices.querySelectorAll('button'));
    answer.hidden = true;
    buttons.forEach(button => button.addEventListener('click', () => {
      const right = button.dataset.choice === card.dataset.answer;
      feedback.textContent = right ? 'Correct. Read the fix below.' : 'Incorrect. Read the cause and fix below.';
      feedback.hidden = false;
      answer.hidden = false;
      answer.open = true;
      buttons.forEach(item => { item.disabled = true; });
    }));
    choices.hidden = false;
  });
})();
