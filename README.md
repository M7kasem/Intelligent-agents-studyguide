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

Open Website/index.html in a browser. The site works offline without a build step.
For GitHub Pages, publish the repository so the PDF links at the project root
remain available. The website entry point is Website/index.html.

### Folder structure

    Website/
      index.html
      assets/
        css/style.css
        js/nav.js
      pages/
        lecture-1/
        lecture-2/
        lecture-3/
        lecture-4/ through lecture-8/
    26_IntelAg_*.pdf

### Adding a topic

1. Put the HTML file in Website/pages/lecture-N/, using a numbered name such as
   02-topic-name.html. Create the lecture folder only when it has content.
2. Link to the shared stylesheet with ../../assets/css/style.css and the
   navigation script with ../../assets/js/nav.js. Use relative paths for
   links to other pages and PDFs.
3. For a topic in the shared Lecture 1, 2 or 3 navigation, add its path and title
   to siteLectures in Website/assets/js/nav.js. Paths there are relative to
   Website/. The script generates topic links and Previous/Next buttons.
4. For the existing standalone overview pages, update their navigation and
   the index card when adding another lecture. Check the page locally.
