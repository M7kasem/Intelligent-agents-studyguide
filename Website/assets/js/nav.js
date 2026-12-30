const siteRoot = new URL('../../', document.currentScript.src);

const siteLectures = [
  {
    title: 'Lecture 1',
    topics: [
      ['pages/lecture-1/01-agents.html', 'AI Agents Example'],
      ['pages/lecture-1/02-ai-ml.html', 'AI & ML'],
      ['pages/lecture-1/03-types-ml.html', 'Types of ML'],
      ['pages/lecture-1/04-neural-networks.html', 'Neural Networks'],
      ['pages/lecture-1/05-parameters-bias.html', 'Parameters & Bias'],
      ['pages/lecture-1/06-genai.html', 'Generative AI']
    ]
  },
  {
    title: 'Lecture 2',
    topics: [
      ['pages/lecture-2/01-agent-definitions.html', 'Agent Definitions'],
      ['pages/lecture-2/02-agent-parts.html', 'Agent Parts'],
      ['pages/lecture-2/03-guardrails.html', 'Guardrails'],
      ['pages/lecture-2/04-genai.html', 'Generative AI'],
      ['pages/lecture-2/05-security-example.html', 'Security Example']
    ]
  },
  {
    title: 'Lecture 3',
    topics: [
      ['pages/lecture-3/01-rise-of-agents.html', 'The Rise of AI Agents'],
      ['pages/lecture-3/02-where-agents-help.html', 'Where Agents Help'],
      ['pages/lecture-3/03-abstraction.html', 'Choosing How to Build'],
      ['pages/lecture-3/04-choosing-how-to-build.html', 'Building an Agent'],
      ['pages/lecture-3/05-adk-multi-agent.html', 'ADK Multi-Agent Systems'],
      ['pages/lecture-3/06-adk-includes.html', 'What ADK Includes'],
      ['pages/lecture-3/07-review.html', 'Review']
    ]
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.slice(siteRoot.pathname.length) || 'index.html';
  function relativeToPage(target) {
    const from = page.split('/').slice(0, -1);
    const to = target.split('/');
    while (from.length && to.length && from[0] === to[0]) {
      from.shift();
      to.shift();
    }
    return '../'.repeat(from.length) + to.join('/');
  }
  const lectureIndex = siteLectures.findIndex(lecture => lecture.topics.some(([file]) => file === page));
  const allTopics = siteLectures.flatMap(lecture => lecture.topics);
  const position = allTopics.findIndex(([file]) => file === page);
  const top = document.getElementById('site-top');
  if (top) {
    const nav = document.createElement('nav');
    nav.className = 'top-bar';
    nav.setAttribute('aria-label', 'Main navigation');
    const home = document.createElement('a');
    home.href = relativeToPage('index.html');
    home.textContent = 'Home';
    if (page === 'index.html') home.setAttribute('aria-current', 'page');
    nav.append(home);
    siteLectures.forEach((lecture, index) => {
      const link = document.createElement('a');
      link.href = relativeToPage(lecture.topics[0][0]);
      link.textContent = lecture.title;
      if (index === lectureIndex) link.setAttribute('aria-current', 'true');
      nav.append(link);
    });
    top.replaceChildren(nav);
  }
  function topicList(lecture) {
    const list = document.createElement('ul');
    list.className = 'topic-list';
    lecture.topics.forEach(([file, title]) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = relativeToPage(file);
      link.textContent = title;
      if (file === page) link.setAttribute('aria-current', 'page');
      item.append(link);
      list.append(item);
    });
    return list;
  }
  const sidebar = document.getElementById('topic-sidebar');
  if (sidebar && lectureIndex >= 0) {
    const lecture = siteLectures[lectureIndex];
    const heading = document.createElement('h2');
    heading.textContent = lecture.title;
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Lecture topics');
    nav.append(topicList(lecture));
    sidebar.replaceChildren(heading, nav);
    const mobile = document.getElementById('mobile-topics');
    if (mobile) {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'Topics';
      const mobileNav = document.createElement('nav');
      mobileNav.setAttribute('aria-label', 'Lecture topics');
      mobileNav.append(topicList(lecture));
      details.append(summary, mobileNav);
      mobile.replaceChildren(details);
    }
  }
  document.querySelectorAll('[data-pager]').forEach(pager => {
    [['Previous', position - 1], ['Next', position + 1]].forEach(([label, index]) => {
      const topic = allTopics[index];
      const element = document.createElement(topic ? 'a' : 'span');
      element.textContent = label;
      if (topic) {
        element.href = relativeToPage(topic[0]);
        element.title = topic[1];
      } else {
        element.setAttribute('aria-disabled', 'true');
      }
      pager.append(element);
    });
  });
  const index = document.getElementById('lecture-index');
  if (index) {
    siteLectures.forEach(lecture => {
      const section = document.createElement('section');
      const heading = document.createElement('h2');
      heading.textContent = lecture.title;
      section.append(heading, topicList(lecture));
      index.append(section);
    });
  }
});
