# Alice Cheng: portfolio

Personal portfolio of Alice Cheng, a graduate student in Business Analytics at the University of Illinois Urbana-Champaign.

Plain HTML, CSS and JavaScript with no build step. To publish, turn on GitHub Pages for the `main` branch, root folder. To preview locally, open `index.html` or run `python3 -m http.server`.

## Pages

- `index.html`: home. A rotatable 3D Penrose staircase (three.js); its four corner pillars open the four pages. A static SVG staircase is the fallback without WebGL.
- `about.html`: introduction, education, experience and projects on a paper background with one drawn line.
- `work.html`: four roles, with sketch illustrations for the Gies AI Hub products and photo stacks for the internships.
- `projects.html`: seven projects as stops on a golden spiral, each opening in a reading panel.
- `more.html`: six glimpses outside work, opened from a network of dots (pencil-sketch animations, a rotatable point-cloud training timeline, a hikes map).
- `projects/bigcurry.html`: BigCurry case study (earlier draft, not linked from the menu).

## How it was built

Built with coding agents; every session, the agent and the exact model are recorded in `AGENT_LOG.md`. Some pages are generated from small Python scripts in `tools/` (`build_projects.py`, `build_more.py`, `work_sketches.py`); edit those and re-run them rather than the generated HTML.

## Credits

three.js (MIT), world-atlas map data from Natural Earth (ISC), Architects Daughter font (SIL Open Font License). Licences are kept beside each file.

## Content

`content/CONTENT.md` is the source of truth for the text and `content/inbody.csv` for the body composition data. The text and charts are written directly into the HTML, so update the pages when these files change.
