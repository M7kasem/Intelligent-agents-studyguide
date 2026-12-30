
(() => {
  const orders = [
    ['Pizza', 'Baking'], ['Kofta', 'Grill'], ['Lentil soup', 'Soup'],
    ['Fattoush', 'Salad'], ['Bread', 'Baking'], ['Chicken skewers', 'Grill'],
    ['Tomato soup', 'Soup'], ['Tabbouleh', 'Salad']
  ];
  const round = document.getElementById('l3-route-round');
  const result = document.getElementById('l3-route-result');
  const count = document.getElementById('l3-route-count');
  const order = document.getElementById('l3-route-order');
  const feedback = document.getElementById('l3-route-feedback');
  const choices = [...document.querySelectorAll('#l3-route-choices button')];
  const next = document.getElementById('l3-route-next');
  const replay = document.getElementById('l3-route-replay');
  let position, score, answered;
  function showOrder() {
    answered = false;
    count.textContent = 'Order ' + (position + 1) + ' of ' + orders.length;
    order.textContent = orders[position][0];
    feedback.textContent = '';
    next.hidden = true;
    choices.forEach(button => { button.disabled = false; });
  }
  function start() {
    position = 0;
    score = 0;
    round.hidden = false;
    result.hidden = true;
    showOrder();
  }
  choices.forEach(button => button.addEventListener('click', () => {
    if (answered) return;
    answered = true;
    const station = orders[position][1];
    const right = button.dataset.station === station;
    if (right) score++;
    feedback.textContent = right ? 'Right. ' + station + '.' : 'Wrong. Send this order to ' + station + '.';
    choices.forEach(choice => { choice.disabled = true; });
    next.hidden = false;
    next.focus();
  }));
  next.addEventListener('click', () => {
    if (!answered) return;
    position++;
    if (position === orders.length) {
      round.hidden = true;
      result.hidden = false;
      document.getElementById('l3-route-score').textContent = 'Score: ' + score + ' / ' + orders.length;
      replay.focus();
    } else {
      showOrder();
      order.focus();
    }
  });
  replay.addEventListener('click', () => { start(); order.focus(); });
  start();
})();
