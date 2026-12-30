
(() => {
  const story = document.getElementById('sandwich-story');
  const switches = [...story.querySelectorAll('input')];
  const verdict = document.getElementById('sandwich-verdict');
  const answers = ['Is it late at night?', 'Is today a free day?', "Do I feel like I'm fainting?"];
  function scoreNow() {
    return switches.reduce((sum,s) => sum + Number(s.dataset.weight)*Number(s.checked), -1);
  }
  function update() {
    const bits = switches.map(s => Number(s.checked));
    const score = scoreNow();
    document.getElementById('sandwich-calculation').textContent =
      '(-2×'+bits[0]+') + (4×'+bits[1]+') + (6×'+bits[2]+') - 1 = '+score;
    verdict.hidden = true;
    verdict.replaceChildren();
  }
  switches.forEach(s => s.addEventListener('change', update));
  document.getElementById('sandwich-decide').addEventListener('click', () => {
    const score = scoreNow();
    const on = switches.map((s,i) => ({s,i})).filter(x => x.s.checked);
    const biggest = on.sort((a,b) => Math.abs(Number(b.s.dataset.weight))-Math.abs(Number(a.s.dataset.weight)))[0];
    verdict.classList.toggle('make', score > 0);
    const lines = [
      score > 0 ? 'Final decision: Make the sandwich.' : 'Final decision: Not now.',
      score > 0 ? 'Score '+score+' is above 0' : 'Score '+score+' is not above 0',
      'Biggest influence: '+(biggest ? answers[biggest.i] : 'Only your starting lean (bias)'),
      'This last step is the activation function turning a number into a decision.'
    ];
    if (switches[2].checked) lines.push("If you actually feel faint, eat now and tell someone if it doesn't pass.");
    verdict.replaceChildren(...lines.map((line,i) => {
      const p = document.createElement('p');
      if (i === 0) { const strong = document.createElement('strong'); strong.textContent = line; p.append(strong); }
      else p.textContent = line;
      return p;
    }));
    verdict.hidden = false;
  });
  document.getElementById('sandwich-reset').addEventListener('click', () => {
    switches.forEach(s => { s.checked = false; });
    update();
  });
  update();
})();
