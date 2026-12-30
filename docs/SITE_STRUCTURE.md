# Study Guide Website

The project is a static study guide built with HTML, CSS and JavaScript.

## File structure

~~~text
Intelligent agents study guide/
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── activation-graphs.js
│       ├── l3-choice.js
│       ├── l3-levels.js
│       ├── l3-review.js
│       ├── l3-routing.js
│       ├── l3-sort.js
│       ├── l4-commands.js
│       ├── l4-concepts.js
│       ├── l4-debug.js
│       ├── l4-review.js
│       ├── lectures.js
│       ├── nav.js
│       └── sandwich.js
├── docs/
│   ├── LECTURES_CONTENT.md
│   └── SITE_STRUCTURE.md
├── pages/
│   ├── lecture-1/
│   │   ├── 01-agents.html
│   │   ├── 02-ai-ml.html
│   │   ├── 03-types-ml.html
│   │   ├── 04-neural-networks.html
│   │   ├── 05-parameters-bias.html
│   │   └── 06-genai.html
│   ├── lecture-2/
│   │   ├── 01-agent-definitions.html
│   │   ├── 02-agent-parts.html
│   │   ├── 03-guardrails.html
│   │   ├── 04-genai.html
│   │   └── 05-security-example.html
│   ├── lecture-3/
│   │   ├── 01-rise-of-agents.html
│   │   ├── 02-where-agents-help.html
│   │   ├── 03-abstraction.html
│   │   ├── 04-choosing-how-to-build.html
│   │   ├── 05-adk-multi-agent.html
│   │   ├── 06-adk-includes.html
│   │   └── 07-review.html
│   ├── lecture-4/
│   │   ├── 01-key-concepts.html
│   │   ├── 02-orchestration-runner.html
│   │   ├── 03-callbacks-react.html
│   │   ├── 04-sdk-components.html
│   │   ├── 05-environment-setup.html
│   │   ├── 06-project-structure.html
│   │   ├── 07-env-file.html
│   │   ├── 08-agent-py.html
│   │   ├── 09-first-agent.html
│   │   ├── 10-beyond-basics.html
│   │   ├── 11-troubleshooting.html
│   │   └── 12-review.html
│   ├── lecture-5/
│   │   └── 01-overview.html
│   ├── lecture-6/
│   │   └── 01-overview.html
│   ├── lecture-7/
│   │   └── 01-overview.html
│   └── lecture-8/
│       └── 01-overview.html
├── pdfs/
│   ├── 26_IntelAg_01.pdf
│   ├── 26_IntelAg_02.pdf
│   ├── 26_IntelAg_03_.pdf
│   ├── 26_IntelAg_04.pdf
│   ├── 26_IntelAg_05.pdf
│   ├── 26_IntelAg_06.pdf
│   ├── 26_IntelAg_07.pdf
│   └── 26_IntelAg_08.pdf
├── templates/
│   └── lecture-page.html
├── tools/
│   └── check_site.py
├── .gitignore
├── index.html
└── README.md
~~~

### What each part does

- **index.html** is the homepage. Navigation builds the lecture lists from `lectures.js`; a `noscript` list links to each lecture's first page.
- **assets/css/style.css** controls shared typography, colors, cards, navigation, tables and responsive layouts.
- **assets/js/lectures.js** holds the ordered list of topics for all eight lectures. Paths are relative to the repository root.
- **assets/js/nav.js** builds the top bar, topic sidebar, mobile Topics menu and Previous/Next buttons.
- **Other scripts in assets/js/** run the sandwich game, activation graphs, and Lecture 3 and 4 activities and review quizzes.
- **pages/lecture-N/** contains the HTML pages for each lecture. Numbered filenames establish the reading order.
- **templates/lecture-page.html** is a starting point for a new topic page.
- **tools/check_site.py** checks local links, anchors, duplicate IDs, the lecture list and homepage fallback links.
- **docs/LECTURES_CONTENT.md** contains the consolidated lecture notes.
- **Lecture PDFs** are the original source materials, stored in pdfs/.
- **README.md** provides setup and maintenance instructions.
- **.gitignore** excludes temporary files and common editor and operating-system files.

## Website design

The design is inspired by W3Schools, with a clean educational layout and a focus on readable study material.

### Navigation

- The dark navy top bar provides Home and links to Lectures 1–8. The current lecture is highlighted.
- A light gray sidebar lists the current lecture's topics, with the current topic highlighted in blue.
- Previous and Next buttons appear above and below every topic, including across lecture boundaries.
- On phones, the sidebar becomes a collapsible **Topics** menu. The top bar wraps when space is limited.

### Colors and typography

| Element | Appearance |
|---|---|
| Background | White |
| Main text | Dark charcoal `#1f2933` |
| Navigation bar | Dark navy `#182b49` |
| Links | Blue `#1d4ed8` |
| AI | Blue `#2563eb` |
| Machine learning | Teal `#0f766e` |
| Neural networks | Purple `#7c3aed` |
| Deep learning | Orange `#c2410c` |
| Generative AI | Pink `#be185d` |
| Extra material | Red italic label with a hollow circle |
| Warning notes | Pale yellow |

The site uses system fonts, approximately 17px body text, larger headings and comfortable line spacing.

### Lesson components

- **Definition boxes** use pale blue backgrounds.
- **Rounded cards** present examples and comparisons.
- **Inline SVG diagrams** illustrate processes, relationships and graphs.
- **Tables** use colored headers and scroll horizontally on narrow screens.
- **Expandable self-check questions** use HTML details elements.
- **Exam summary tables** support revision.
- **Interactive activities** include the sandwich perceptron game.
- **Extra labels** identify optional material outside the lecture.

### Layout and responsiveness

The shared desktop layout uses a 240px sidebar and a reading area with a maximum width of 900px. At 760px and below, the sidebar collapses into the Topics menu.

The core website works offline using relative paths. It requires no framework, package installation or build step. External video links and thumbnails require an internet connection.

## Adding a new topic

1. Copy `templates/lecture-page.html` into `pages/lecture-N/` with a numbered filename.
2. Keep the shared stylesheet and load `../../assets/js/lectures.js` before `../../assets/js/nav.js`.
3. Add the topic's path and title to the appropriate `topics` array in `assets/js/lectures.js`. For a new lecture, add a lecture object and update the homepage's `noscript` links.
4. Keep the contents links and section IDs in sync. Run `python tools/check_site.py` from the repository root.
