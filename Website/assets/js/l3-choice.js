
(() => {
  const form = document.getElementById('l3-choice-form');
  const decide = document.getElementById('l3-choice-decide');
  const result = document.getElementById('l3-choice-result');
  const names = ['external', 'search', 'shared'];
  function answers() {
    const data = new FormData(form);
    return names.map(name => data.get(name));
  }
  form.addEventListener('change', () => {
    decide.disabled = answers().some(answer => answer === null);
    result.hidden = true;
    result.replaceChildren();
  });
  decide.addEventListener('click', () => {
    const values = answers();
    if (values.some(answer => answer === null)) return;
    const [externalOrSupportOrPhone, searchCompanyData, agentsShareHistoryState] =
      values.map(answer => answer === 'yes');
    let choice, reason;
    if (externalOrSupportOrPhone) {
      choice = 'Conversational Agents';
      reason = 'External-facing conversations, human support or phone platforms take priority.';
    } else if (searchCompanyData) {
      choice = 'Agentspace';
      reason = 'Internal search across company data is the first matching need.';
    } else if (agentsShareHistoryState) {
      choice = 'ADK with Agent Engine';
      reason = 'ADK supports agent communication through conversation history and shared state.';
    } else {
      choice = 'Custom (Google Gen AI SDK or LangChain) with Agent Engine';
      reason = 'None of the first three needs was selected. Custom building blocks can be deployed to Agent Engine.';
    }
    const heading = document.createElement('strong');
    heading.textContent = choice;
    const explanation = document.createElement('p');
    explanation.textContent = reason;
    result.replaceChildren(heading, explanation);
    result.hidden = false;
  });
  form.addEventListener('reset', () => {
    decide.disabled = true;
    result.hidden = true;
    result.replaceChildren();
  });
})();
