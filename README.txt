ASSETS — what to drop here
==========================
1. portrait.jpg   — black & white, passport-style, 3:4 ratio (e.g. 900×1200).
                    Then in index.html, inside <div class="portrait__img"> replace the
                    <svg> silhouette with: <img src="assets/portrait.jpg" alt="Michael Joshua Irwanto">
2. resume.pdf     — your CV. Then point both "Resume" links to it:
                    in index.html search for id="resumeBtn" and id="resumeBtn2",
                    change href="#" to href="assets/resume.pdf" and remove the alert() in script.js.

REAL CONTENT (most important)
=============================
Open script.js, find the OPS array near the top, and replace each project's
problem / approach / outcome with REAL specifics + numbers, plus real GitHub/demo links.
This is what gets interviews — not the loader animation.

DEPLOY
======
Keep index.html, style.css, script.js and the assets/ folder together in one folder.
Drag that folder to Netlify, or push to a GitHub repo and enable GitHub Pages.
