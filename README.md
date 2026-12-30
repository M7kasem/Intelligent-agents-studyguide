# Agents

<!--
```diff
+ Next Lecture will be in the faculty (Thursday, 3 Dec) Insha Allah
- The day is Thursday
```
-->
  

## Online Links: Thursday at 7:00 pm
```diff
+ Online Link 1: https://meet.google.com/tic-vqeo-hwj
+ Online Link 2: https://meet.google.com/xue-pmtn-kvr
- Our next Lecture will be online next Thursday (24 Dec.) at 7:00 pm
```


<!--
## Online Links: Sunday at 7:30 pm
+ Online Link 1: https://meet.google.com/tic-vqeo-hwj
+ Online Link 2: https://meet.google.com/xue-pmtn-kvr


```diff
- Our next Lecture will be online next Sunday, 22 Nov
```
-->


<!--
- There is no Lecture this week due to midterm exams
- We have a lecture in the faculty tomorrow, 5th Nov (important to attend)
+ Next Lecture  will be in the faculty, Insha Allah (next week)
+ Midterm exam includes lectures 1, 2, 3, 4, and 5.

**bold** no
+ Please share with all your colleagues.
- There is no lecture on **Sunday, 27 Sept** 2026

+ Regarding the summer course, we can have an online meeting next Friday (31 July) at 7 pm
+ https://meet.google.com/qcn-nheh-ehe

## Task: Please share with your colleagues
- Each one of you should do the following task.
- Deadline is 5 September.
- Please prepare a technical report (4 pages only) on best practices and architectural patterns for securing AI agents.
  - The report should outline key threat vectors, such as indirect prompt injection, unauthorized tool execution, privilege escalation, and sensitive data leakage, along with concrete mitigation strategies. 
  - It should cover guardrails, least-privilege permission models for agentic tool use, runtime sandboxing, and audit logging.
-->

<!-- - Regarding our next lectures on Nov 16th, our lectures in the two courses will be postponed. -->
<!-- + Our next lectures, next Sunday (Nov 30th), will be at their times in Room 8, Insha Allah. -->
<!-- - Our lectures on Dec 7th in the two courses will be postponed. -->




## Study guide website

Open `index.html` in a browser. The site works offline without a build step.
For GitHub Pages, publish the repository root.

### Folder structure

    index.html
    assets/css/style.css
    assets/js/
    pages/lecture-N/
    pdfs/
    docs/LECTURES_CONTENT.md
    docs/SITE_STRUCTURE.md
    tools/check_site.py
    templates/lecture-page.html

### Navigation and new pages

1. Copy `templates/lecture-page.html` to `pages/lecture-N/` with a numbered
   filename. The template's asset paths are relative to that folder.
2. Add the topic path and title to `assets/js/lectures.js` in reading order.
   For a new lecture, add a lecture object and update the `noscript` links
   in `index.html`.
3. Keep contents links and section IDs in sync. PDF links from a topic page
   use `../../pdfs/filename.pdf`.
4. Run `python tools/check_site.py` from the repository root.
