
(() => {
  const levels = [
    ['Build your own', 'Function calling, Gemini, Vertex components.', 'Make the sandwich from scratch.'],
    ['Low-level orchestration framework', 'LangChain, GenKit.', 'Follow a recipe.'],
    ['Agent-specific frameworks', 'Agent Development Kit, Smolagent, CrewAI, LangGraph, AG2/Autogen.', 'Use a meal kit.'],
    ['Ready solutions', 'Agentspace, Conversational Agents.', 'Buy the sandwich ready.']
  ];
  const slider = document.getElementById('l3-level');
  const boxes = [...document.querySelectorAll('.l3-level-box')];
  const points = [...document.querySelectorAll('.l3-plot-point')];
  function showLevel(value) {
    const level = Number(value);
    const [name, tools, story] = levels[level - 1];
    slider.value = String(level);
    slider.setAttribute('aria-valuetext', 'Level ' + level + ', ' + name);
    boxes.forEach(box => {
      const selected = Number(box.dataset.level) === level;
      box.classList.toggle('l3-selected', selected);
      box.setAttribute('aria-pressed', String(selected));
    });
    points.forEach(point => point.classList.toggle('l3-selected', Number(point.dataset.level) === level));
    document.getElementById('l3-level-name').textContent = 'Level ' + level + ' · ' + name;
    document.getElementById('l3-level-tools').textContent = tools;
    document.getElementById('l3-level-story').textContent = story;
  }
  slider.addEventListener('input', () => showLevel(slider.value));
  boxes.forEach(box => box.addEventListener('click', () => showLevel(box.dataset.level)));
  showLevel(slider.value);
})();
