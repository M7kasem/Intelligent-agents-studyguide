# Study Guide Website

The project is a static study guide built with HTML, CSS and JavaScript.

## File structure

~~~text
Intelligent agents study guide/
├── .gitignore
├── README.md
├── 26_IntelAg_01.pdf
├── 26_IntelAg_02.pdf
├── 26_IntelAg_03_.pdf
├── 26_IntelAg_04.pdf
├── 26_IntelAg_05.pdf
├── 26_IntelAg_06.pdf
├── 26_IntelAg_07.pdf
├── 26_IntelAg_08.pdf
└── Website/
    ├── index.html
    ├── assets/
    │   ├── css/
    │   │   └── style.css
    │   └── js/
    │       └── nav.js
    └── pages/
        ├── lecture-1/
        │   ├── 01-agents.html
        │   ├── 02-ai-ml.html
        │   ├── 03-types-ml.html
        │   ├── 04-neural-networks.html
        │   ├── 05-parameters-bias.html
        │   └── 06-genai.html
        ├── lecture-2/
        │   ├── 01-agent-definitions.html
        │   ├── 02-agent-parts.html
        │   ├── 03-guardrails.html
        │   ├── 04-genai.html
        │   └── 05-security-example.html
        ├── lecture-3/
        │   ├── 01-rise-of-agents.html
        │   ├── 02-where-agents-help.html
        │   ├── 03-abstraction.html
        │   ├── 04-choosing-how-to-build.html
        │   ├── 05-adk-multi-agent.html
        │   ├── 06-adk-includes.html
        │   └── 07-review.html
        ├── lecture-4/01-overview.html
        ├── lecture-5/01-overview.html
        ├── lecture-6/01-overview.html
        ├── lecture-7/01-overview.html
        └── lecture-8/01-overview.html
~~~

### What each part does

- **Website/index.html** is the homepage. It lists Lecture 1, 2 and 3 topics and links to the other lecture overviews.
- **assets/css/style.css** controls shared typography, colors, cards, navigation, tables and responsive layouts.
- **assets/js/nav.js** stores the Lecture 1, 2 and 3 topic lists and generates navigation, including Previous and Next buttons.
- **pages/lecture-N/** contains the HTML pages for each lecture. Numbered filenames establish the reading order.
- **Lecture PDFs** are the original source materials, stored at the project root.
- **README.md** documents the project and how to add pages.
- **.gitignore** excludes temporary files and common editor and operating-system files.

## Website design

The design is inspired by W3Schools, with a clean educational layout and a focus on readable study material.

### Navigation

- A dark navy top bar provides Home, Lecture 1, Lecture 2 and Lecture 3 links.
- A light gray sidebar lists the current lecture's topics.
- The current topic is highlighted in blue.
- Previous and Next buttons appear above and below each Lecture 1, 2 and 3 topic.
- On phones, the sidebar becomes a collapsible **Topics** menu.

Lectures 4–8 currently use their original standalone overview layouts.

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

1. Create a numbered HTML file in the appropriate `Website/pages/lecture-N/` folder.
2. Link to `../../assets/css/style.css` and `../../assets/js/nav.js` where the shared layout is used.
3. For a Lecture 1, 2 or 3 topic, add its path and title to `siteLectures` in `nav.js`. Paths there are relative to `Website/`.
4. Follow the existing headings, cards, tables and diagram styles.
5. For a standalone lecture overview, update the homepage card and its navigation as needed.
