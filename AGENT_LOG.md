# Agent log

## 2026-12-12

- **Agent:** Claude Code on the web
- **Model:** Sonnet 5.5 (`claude-sonnet-5-5`, the model configured for the session; the request named Opus 5.5)

### What was asked

Build the first version of a personal portfolio website: plain HTML, CSS and JavaScript for GitHub Pages; pages for home, About, Work, Projects & Competitions, the BigCurry case study and More About Me; text exactly as in `content/CONTENT.md`; a dark warm style following a reference image; a static SVG isometric staircase with four linked pillars on a non-scrolling home page; responsive on desktop and phone; no phone number or home address; a new README, this log, and small commits.

### What was changed

- Added `content/CONTENT.md` and `content/inbody.csv` (attached to the session).
- Added shared styles (`css/style.css`), script (`js/main.js`), favicon and `.nojekyll`.
- Added the home page with three staircase layouts (wide, portrait, short landscape).
- Added About, Work, Projects & Competitions, BigCurry and More About Me pages, with SVG charts.
- Replaced the README and added this log.

### Notes

- The repository was not accessible while building, so the work was done in a local repository first. After GitHub access was granted, the commits were replayed onto `main` and pushed.
- The rotatable 3D staircase and the interactive body figure are left for later sessions.

## 2026-12-12 (second session)

- **Agent:** Claude (claude.ai chat with GitHub access)
- **Model:** Opus 5.5

### What was asked

Replace the static staircase on the home page with a 3D version that visitors can drag to rotate, keeping the four pillars as links that bounce and glow when hovered, in the style of the reference image.

### What was changed

- Added Three.js 0.170.0 (MIT licence) as a local file in `js/vendor/`, so the site does not depend on a CDN.
- Added `js/stairs3d.js`: a 3D staircase loop with an orthographic camera. Dragging rotates it; on release it eases back to the resting angle. Hovering a pillar or its label lifts the pillar and adds an amber glow; on touch screens a tap highlights the pillar before opening the page. Dotted leader lines follow the pillars as they move.
- The static SVG staircase stays in the page as the fallback when WebGL or JavaScript is unavailable.
- Checked the layout at 1440 × 900, 390 × 844 and 844 × 390 with screenshots.

## 2026-12-12 (third session)

- **Agent:** Claude (claude.ai chat with GitHub access)
- **Model:** Opus 5.5

### What was asked

Restyle the site after comparing four colour studies (the olive version was chosen): Times New Roman throughout, a grainy textured background with a soft gradient, more detailed stairs, a pillar that lights up from inside with a slight lift on hover, labels that hide while the staircase is rotating, a Contact button with email and LinkedIn icons, the current location in the top right, and a background that responds while rotating.

### What was changed

- New palette (off-white #F7F5F1, viridian text #344945, olive accent #6F6C43) and Times New Roman on every page; the Figtree web font was removed.
- A film-grain texture over every page; an olive radial gradient behind the staircase on the home page that grows slightly while the staircase rotates.
- Stairs: thin outlines on every step and pillar, lighter stone, and pillar bottoms that fade out.
- Hover: the whole pillar lights up from inside and lifts slightly.
- Labels and leader lines fade out while rotating and return 0.5 s after the staircase settles.
- Footer replaced with a Contact button that opens email and LinkedIn links; "Champaign, Illinois" added in the top right.
- Checked at 1440 × 900 and 390 × 844, plus the BigCurry and About pages.

## 2026-12-12 (fourth session)

- **Agent:** Claude (claude.ai chat with GitHub access)
- **Model:** Opus 5.5

### What was asked

Rebuild the staircase as a real Penrose staircase (reference: an impossible staircase built from bricks), keep the staircase wherever the visitor stops rotating, bring the labels back 0.1 s after release, keep a gradient on a highlighted pillar, make the hover bounce slower, and turn the description text light grey on hover.

### What was changed

- The staircase is now one ring of 22 stone columns that climbs a step at every column and still seems to close. It is a spiral whose end sits exactly in front of its start along the camera's line of sight, so the illusion holds only at the starting angle; rotating it reveals the gap.
- No snap-back: the staircase stays where it is released, and labels return 0.1 s later.
- Hover brightens the corner column's own colour instead of flooding it with light, so the top-to-bottom gradient stays; the bounce is slower; the description turns light grey.
- Phone layout: the staircase is smaller and fades out above the lower labels.

## 2026-12-12 (fifth session)

- **Agent:** Claude (claude.ai chat with GitHub access)
- **Model:** Opus 5.5

### What was asked

At some angles the staircase was cut off behind the name area; let it appear across the whole page. Also let the staircase keep turning a little with the drag's momentum instead of stopping instantly.

### What was changed

- The 3D canvas now fills the whole window (behind the name, tagline and labels), so the staircase is no longer clipped at the top of the stage area. Columns reach past the bottom of the screen and fade out.
- After release, the staircase keeps the drag's speed and slows to a stop over about a second; labels return 0.1 s after it stops.

## 2026-12-16

- **Agent:** Claude (claude.ai chat with GitHub access)
- **Model:** Opus 5.5

### What was asked

Leader lines tangled after rotating because the four labels stayed in fixed places; let labels follow their pillars. Remove the outline around Contact, and have the email and LinkedIn links rise into view over a soft lit gradient.

### What was changed

- Labels now move between four slots around the staircase. When the staircase stops, each label takes the slot that suits where its pillar ended up, choosing the pairing with no crossing leader lines and the shortest lines. At the starting angle the original layout is kept.
- Contact is plain text with its icons; clicking it slides up a frosted panel with an olive-to-cream gradient and a soft highlight, and the two links rise in one after the other. Escape or a click elsewhere closes it.
- Checked at four angles on 1440 × 900 and 390 × 844.

### Follow-up: balanced label layout and smooth leader lines

- **Asked:** labels should not sit on the stairs when there is empty space nearby; spread the four labels evenly for the most balanced layout; leader lines should never turn at 90 degrees, only gentle bends.
- **Changed:** the fixed slots are gone. When the staircase comes to rest, the page maps the area the staircase covers (including the courtyard inside it), searches the open space for label spots, and picks the combination that keeps every label clear of the stairs, close to its pillar, spread across the screen, and free of crossing lines. Each leader is now one smooth curve that leaves the pillar towards the label and arrives along the label's edge, with no turn sharper than about 60 degrees. Labels placed to the left of their pillar are right-aligned, and labels above or below are centred.
- **Checked:** four angles each at 1440 × 900, 1280 × 720 and 390 × 844; layout takes 10 to 60 ms.

### Follow-up: straight leader lines

- **Asked:** mostly straight lines; where needed, one slight bend of at least 160 degrees inside, with the last short stretch running level into the title.
- **Changed:** curves replaced. Each leader is a straight line from the pillar to the side of the title (or the top or bottom edge for labels above or below). When a straight line would meet the label at an awkward angle, the line takes one bend of at most 20 degrees and finishes with a short level run into the title. Placement prefers straight lines and checks the full path for crossings.
- **Checked:** four angles each at 1440 × 900, 1280 × 720 and 390 × 844.

### About page redesign

- **Asked:** a minimalist About page with Alice's new copy (tagline, introduction, education, work experience, projects and competitions), a paper-like slightly rough background, a space for a portrait, and a quiet editorial style. References: oversized serif type with a hand-drawn line, dots joined by fine lines, a large numeral cut by a vertical rule, and a numbered list. Palette #F1F1F0, #322D23, #625B52, accent #F04B12.
- **Changed:** new about.html with its own css/about.css and js/about.js. Asymmetric two-column layout; oversized "About" with the tagline and a portrait placeholder; chapters 1 to 3 marked by half-hidden numerals behind a hairline; experience as a numbered list; projects staggered with small vermilion dots. One vermilion line is drawn through the page from the measured gutters, swinging out between sections and ending at a vermilion dot; it draws itself while scrolling. Paper texture from layered SVG noise. Sections fade in gently; reduced-motion users see everything at once.
- **Checked:** 1440 × 900 and 390 × 844 full-page screenshots, no script errors.

### About page, round 2

- **Asked:** smaller "About" (still larger than the tagline); add NCCU GPA 3.87/4.0, Academic Excellence Award (ranked 1st of 84, Feb 2025) and Accounting Intercollegiate Exam (12th of 1,100 university-wide); relevant courses behind an expand button; "Prudential Innovation Lab (Hackathon)"; Make-A-Thon role changed to Team Member; contact line at the size of "Say hello", centred, with the vermilion dot bouncing softly when the pointer is near; navigation pinned to the top.
- **Changed:** all of the above. Course lists open and close with a small plus that turns into a minus, and the vermilion line redraws as the page grows. The closing dot has a soft squash-and-stretch hop with a shadow, only on devices with a pointer and when motion is allowed. The navigation stays at the top over a translucent paper band, with a hairline once the page scrolls. Fixed the paper texture, which had been hidden behind the page background, and tuned it so the page averages close to #F1F1F0.
- **Checked:** 1440 × 900 and 390 × 844, course toggle open state, no script errors.

### About page, round 3

- **Asked:** bring back the earlier paper texture; make the vermilion dot matte, smaller, and place it to the left of the contact line; fold GPA and honours into an expandable section styled like Relevant courses.
- **Changed:** restored the flat grey-white with the stronger fine grain; the dot is now a small matte ball (flat colour, faint grain, soft inner shade) beside the email, still where the line ends and still hopping gently on hover; added a "GPA & honors" toggle above "Relevant courses".
- **Checked:** 1440 × 900 and 390 × 844, no script errors.

### Work page redesign

- **Asked:** carry the About page's style into Work with small variations: a #435D73 blue line, and each employer in its own colour (Gies AI Hub #F04B12, Deloitte #86BC26, Otsuka #0172BE, National Center of Photography and Images #AFA593). New copy for all four roles. Editorial sketch illustrations for the two Gies AI Hub products, Atrium and Sondeo, since there are no images to show; room for two or three photos for the other three roles.
- **Changed:** new work.html sharing the About stylesheet, plus css/work.css. The line script moved to js/paper.js so both pages use it. Opening index of the four roles with coloured dots linking to each section; chapters 1 to 4 with numerals in each employer's colour; Gies AI Hub split into Atrium and Sondeo with hand-drawn SVG illustrations (assets/work/atrium.svg, sondeo.svg) in an architectural sketch style: wobbly ink lines, hatched offset shadows, handwritten arrows and notes, fictional example content. Photo frames wait for images; each role's reflection is set as an italic quote with a rule in its colour. On phones the illustrations open full size when tapped.
- **Note:** the screenshots and architectural sketch references mentioned in the brief were not attached, so the illustrations follow the written description.
- **Checked:** 1440 × 900 and 390 × 844, no script errors.

### Work page, round 2

- **Asked:** Gies AI Hub colour #FFE600; remove the opening list of roles; put "Work" and its tagline on the right and the role text on the left, the opposite of About; more depth in the images, sliding out sideways beside the text, a little smaller; all large numerals in #435D73, with each employer's colour kept to fine lines and small marks; looser, more architectural-sketch illustrations with less information (two reference sketches supplied).
- **Changed:** the grid is mirrored on this page (text column left, numerals and images right); numerals are slate blue and cut from the other side; each role title has a short underline in the employer's colour. Images now sit in the right column beside the paragraph they belong to (js/work.js places them below the numeral and grows the column to fit). Photos are layered stacks of three overlapping frames that glide in from the text side one after another; sketches glide in the same way. The two illustrations were redrawn from a script (tools/work_sketches.py) that draws overshooting, double-pass pen lines, corner ticks, hatching, yellow highlighter marks and lettering in Architects Daughter (SIL Open Font License, embedded in the SVGs; licence in tools/).
- **Checked:** 1440 × 900 and 390 × 844, slide-in mid-transition, no script errors.

### Work page, round 3

- **Asked:** Atrium and Sondeo text behind an expand button, with each illustration appearing as its text opens; smaller, slightly lighter reflections for roles 2 to 4; numerals showing a little more but still partly behind the rule; remove the email at the bottom.
- **Changed:** "Read more" toggles (same style as the About page's course toggles) on both products; each sketch stays hidden until its product is opened, then glides in beside it, and the column re-flows so open sketches never overlap. Reflections now about 1rem in the soft grey. Numerals widened from 0.31em to 0.44em of visible glyph. The closing line keeps only the link to Projects & Competitions.
- **Checked:** 1440 × 900 and 390 × 844 with products closed, one open and both open; no script errors.

### Work page: photo timing

- **Asked:** start the photos' slide-in two seconds after the company name scrolls into view.
- **Changed:** js/work.js now watches each role's title and reveals that role's photo stack two seconds later (frames still follow one another). Rewrote the script cleanly while doing so.
- **Checked:** at 1440 and 390 wide, the stack is still hidden at 1.5 s and shown by 2.3 s; product sketches still open on demand.

### Work page: Deloitte photos

- **Asked:** add three Deloitte photos, with the team lunch photo largest.
- **Changed:** resized the photos to at most 1400 px and re-saved them without EXIF metadata (location data removed) as assets/work/deloitte-1 to -3.jpg; a "wide-lead" stack layout puts the group photo across the top, with the portrait and the two-person photo tucked below it so the overlap falls on the table rather than faces; alt text written for each.
- **Checked:** 1440 × 900 and 390 × 844.

### Work page: Deloitte photo carousel (trial)

- **Asked:** smaller photos (each about a quarter of the group photo's size), styled as upright panels at a slight axonometric angle, in a looping 3D carousel: centre photo front-facing and sharp, side photos angled, set back and blurred; hovering a side photo brings it to the centre; tap or swipe on touchscreens; gentler on mobile. Try on Deloitte first. (The axonometric reference image mentioned in the brief was not attached.)
- **Changed:** the Deloitte stack is now a carousel. Panels keep their original files; the angle is pure CSS (a gentle skewY so verticals stay upright and the top and bottom edges rise to the right), sides are placed with translateZ and rotateY under perspective and blurred, and all three swap slots together with an 0.85 s ease. Mouse hover, click, tap, horizontal swipe and arrow keys all move it; a short lock stops panels that slide under a still pointer from triggering again. On phones the skew and turn are smaller and the sides pulled in so all three stay on screen. Renamed the panel class to avoid a clash with an existing .panel style. Photos still appear two seconds after the company name, or shortly after the photos themselves come into view if the name was scrolled past.
- **Checked:** hover swap at 1440 × 900; 390 × 844 layout; reveal timing; no script errors.

### Work page: flat photo stacks with all photos

- **Asked:** drop the angled 3D carousel and go back to flat layered stacks at the current small size; keep the two-second slide-in after the company name with photos following one another, and keep the sketches opening only with "Read more". Use every uploaded photo (Otsuka 4, NCPI 5) and keep the Deloitte group photo as the main one.
- **Changed:** removed the carousel CSS and JS. Each stack now lists its own frame positions (left, top, width), so stacks of 3, 4 or 5 small overlapping frames share one style; up to five frames follow one another into place. The uploaded Otsuka and NCPI photos were renamed to lowercase, resized to at most 1400 px and re-saved without metadata (none had location data); the large originals were removed from the current tree. Alt text written for each.
- **Checked:** 1440 × 900 and 390 × 844; reveal still waits two seconds after the company name; no script errors.

### Projects page redesign

- **Asked:** a Projects & Competitions page for seven projects (copy and materials supplied), in the About/Work style but laid out so all seven can be previewed on the first screen and opened for more detail; theme colour #386C72; golden-ratio layout, with reference images (a golden-spiral grid poster, a timeline spread with vertical rules, a route-map spread).
- **Changed:** new projects.html (generated by tools/build_projects.py from the copy), css/projects.css and js/projects.js. The first screen is a golden rectangle split into seven squares that shrink by φ, with faint construction lines and + marks; a teal golden spiral runs through them and each project is a numbered stop on it, labelled with a short title and tag and a leader line. The map is sized from the remaining screen height so all seven stops are visible without scrolling. Choosing a stop opens a reading panel 61.8% of the screen wide (full width on phones) with previous/next, Close, Escape, focus kept inside, and a shareable #project link; sections sit on a 38.2/61.8 grid with each label hung from a vertical rule; galleries use golden proportions and open images full size. On phones the stops become a vertical route list under the spiral.
- **Files:** organised uploads into assets/projects/<project>/ (lowercase names, no spaces), converted PNG photos to JPEG at up to 1400 px, and cut selected slides from the Big Ten, SpoonSaver and A Day in Sugar PDFs as images. Removed a stray empty file at assets/projects. The AWG demo image is a placeholder until uploaded. The SpoonSaver full deck is kept but not linked, pending a check on patient details in it.
- **Checked:** 1440 × 900, 1280 × 720 and 390 × 844, panel open, scroll and close; no script errors.

### Projects page, round 2

- **Asked:** add the uploaded AWG screenshot; a slow, soft, misted light drifting along the golden spiral from the lower left so the page feels alive without input; slightly larger stop labels; stops flash #C3D2D4 when the pointer comes near; smaller, tighter galleries for the Make-A-Thon, Prudential and Red Cross; Big Ten with the analysis page large and the cover small; Prudential photos 1 and 4 swapped; a hand-drawn bright orange ring around "25 grams" in A Day in Sugar; the Academic Performance poster behind an expand button.
- **Changed:** AWG demo image in the Example section (resized, moved to assets/projects/awg/demo.png). A blurred radial light travels the spiral over 18 s, easing as it winds in, fades out, rests and repeats; stops it passes and stops the pointer nears give a short pale flash. Labels about 10% larger. Gallery variants: a six-column grid for the Make-A-Thon, a tall lead with three beside it for Prudential, a wide analysis lead for Big Ten, narrower galleries where asked. The ring is an SVG path that draws itself when the project opens. The poster sits behind a "View the exhibition poster" toggle. Renamed the light's class after it clashed with an existing .glow style.
- **Checked:** 1440 × 900; each project panel; light visible mid-run; no script errors.

### About portrait and Projects round 3

- **Asked:** use the uploaded portrait on About; blur the AWG screenshot and show it smaller; a fainter outer mist on the light; Make-A-Thon slides stacked vertically with the photos beside them, aligned right and tidier; the Prudential award-stage photo largest; the "25 grams" ring in a coloured-pencil style, drawn beneath the text; Red Cross photos in one column at a size between the two before; the Academic Performance poster aligned right and a little larger.
- **Changed:** portrait resized and saved as assets/alice.jpg (no location data), placeholder replaced. AWG demo: the answer, table and assumptions blurred so no client figures are readable, only the question and layout remain; shown at 26rem with a "Client figures blurred" note; the unblurred file removed from the site. Light gradient's outer stops reduced. New gallery layouts: split (slides one column, photos the other, right-aligned), column (single 18rem column). Ring redrawn as two pencil passes through a grain filter, layered under the words.
- **Checked:** 1440 × 900 for About and each affected project; no script errors.

### About and Projects round 4

- **Asked:** add A Day in Sugar to the About page's project list; replace the light's halo with a small gradient point riding on the line (centre #C3D2D4), subtler and slower; Prudential and Red Cross galleries aligned right, Prudential's small photos a little larger; a bigger Academic Performance poster; project photos should no longer open full size.
- **Changed:** About lists seven projects. The light is now a 5-unit radial gradient (#C3D2D4 fading to the line's teal), no blur, at 85% opacity, taking 30 s per pass. Prudential uses a 1.35 : 1 split at up to 38rem, aligned right; Red Cross column aligned right; poster up to 34rem. Gallery images are plain figures, not links.
- **Checked:** 1440 × 900; no script errors.

### Projects: the light becomes a colour change in the line

- **Asked:** not a moving point; the line itself should change colour.
- **Changed:** removed the point. Seven stacked dash overlays of the same spiral path, each a little longer and fainter, form a short stretch (about 9% of the spiral) that shades from the line's teal to #C3D2D4 at its centre and back; the stretch moves along the spiral over 30 s, fades at the ends, rests and repeats.
- **Checked:** 1440 × 900 at 2× zoom; no script errors.

### Projects: lighter centre for the line's colour change

- **Asked:** the palest point of the colour change should reach #EDF1F2.
- **Changed:** the overlay colour is now #EDF1F2, with 16 layers at 18% each so the centre stacks to nearly solid #EDF1F2 and the shading from teal is smooth rather than stepped.
- **Checked:** 1440 × 900 at 2× zoom; no script errors.

### Projects: page title

- **Asked:** the About page's project list did not look updated; retitle the Projects page "Projects & Competitions" a little smaller.
- **Checked:** the About page in the repo and on the deployed build already lists seven projects (deployment succeeded); the browser was showing a cached copy, so a hard refresh was suggested.
- **Changed:** the Projects heading now reads "Projects & Competitions", sized down (about 4.4rem at most on desktop, 2.4rem on phones) so it sits on one line beside the tagline.

### Work page: note above the NCPI photos

- **Asked:** add a short note above the National Center of Photography and Images photos about photographing the participants' handmade journals.
- **Changed:** a small italic note with a fine rule in the employer's colour sits above the NCPI photo stack and fades in with it. The placement script leaves room for the note below the numeral on desktop and above the photos on phones. Frame layering and slide-in delays now count photos only (nth-of-type), so the note does not shift them.
- **Checked:** 1440 × 900 and 390 × 844; no script errors.

### More About Me page

- **Asked:** a warm, personal page with six sections (Ballet, Judo, Weight Training, Learning, Trails, Volunteering), titles opening each one; loose gesture-sketch animations of a ballerina turning and two judoka (tai-otoshi), after the supplied pencil references; a rotatable sage point-cloud figure as a timeline for four InBody 270 check-ins, easing into quarter turns like the homepage staircase, with readings that stay readable and dates that can be chosen directly; an "In progress" learning section; a world map of four hikes; a volunteering section; network-style layout references.
- **Changed:** new more.html (generated by tools/build_more.py), css/more.css, js/more.js, js/pointcloud.js. The page opens with a network of six linked nodes that open and scroll to each section. Sections open from their titles; Learning is a card that turns over. The two sketches are drawn on canvas each frame from 3D joint keyframes, projected under a slowly swaying camera, with several overshooting passes per limb, gesture ovals, a line of action and dark pressure marks, a faint arc traced by one joint, and two fading ghost poses; the line "boils" every 140 ms. They loop in 5.6 s and 6.2 s and only run while on screen. The point-cloud figure (three.js) is sampled from capsules and an ellipsoid head, with threads to near neighbours and a floor ring marking the four check-ins; drag, swipe, arrow keys or the date buttons turn it, and the readings show changes against the previous check-in. The map is an equirectangular SVG built from world-atlas land data (ISC licence in assets/more/), with a dashed route in date order. Photo slots load assets/more/<name>.jpg automatically once uploaded.
- **Checked:** 1440 × 900 and 390 × 844; animation frames; drag and date selection; no script errors.

### More About Me: network stage

- **Asked:** instead of a long scroll, open each glimpse from the six-dot network: the chosen section comes out of its dot and settles on the right while the network and title shrink to the left; the network should draw itself dot by dot on first view only; keep the title, smaller, above the network; accent #9F5F58; make each of the four Learning activities its own flip card.
- **Changed:** the page is now a single-screen stage (js/more.js). The network is drawn by script from two layouts (wide for the overview, tall for the left column) and tweens between them in 0.85 s while the title block shrinks with a FLIP animation. On load the dots fade in as the lines draw one after another. Choosing a dot sends a small dot from the network to the section number, and the section unfolds from there with a circular reveal; switching fades the panel and repeats; "All six", Escape, the title or the browser's back button return to the overview, and each glimpse has its own #link. On phones the network becomes a slim strip above the panel. Learning has four cards with loose pencil drawings on the back. Renamed the panel class after a clash with an existing .panel style.
- **Checked:** 1440 × 900 and 390 × 844, every section, back to overview; no script errors.

### More About Me: learning cards and postcard

- **Asked:** smaller, more refined Learning cards set straight in a row (after a supplied numbered-tile reference): the front a number over a misted black-and-white photo of the sport, the back the sport's name; "In progress" handwritten and written out slowly, without the tilted dashed outline; a smaller postcard with smaller photos.
- **Changed:** four square 8.6rem cards in one row (two by two on phones), large white numerals 01 to 04 bleeding off the bottom-right edge over a greyscale, blurred photo (assets/more/learn-skating.jpg, learn-calisthenics.jpg, learn-skiing.jpg, learn-tennis.jpg once uploaded; a blurred line drawing stands in until then); the back shows the name with a short accent rule. "In progress" is set in Architects Daughter (OFL, assets/fonts/) and revealed left to right in steps when the section opens. Postcard capped at 40rem with a narrower photo column and smaller stamp.
- **Checked:** 1440 × 900; no script errors.

### More About Me: learning cards without the flip

- **Asked:** the flip showed the front numeral through the back in some browsers; choose a simpler interaction (option B: reveal in place); rename Skiing to Snowboarding.
- **Changed:** the cards no longer turn. Each shows its numeral over a misted greyscale photo; on hover, focus or tap the photo sharpens and takes back some colour, the numeral sinks away and the sport's name rises in. No 3D, so behaviour matches across browsers. Skiing renamed to Snowboarding (photo file learn-snowboarding.jpg).
- **Checked:** 1440 × 900 hover states; no script errors.

### More About Me: In progress label

- **Asked:** set "In progress" in Times New Roman italic.
- **Changed:** the label now uses the site serif in italic; the slow left-to-right writing reveal is kept.

### More About Me: Trolltunga video slot

- **Asked:** play a Trolltunga video on a loop.
- **Changed:** the first Trolltunga slot is now a silent, looping, inline video that loads assets/more/trolltunga.mp4 when present, plays only while on screen, and stays still for reduced-motion users; a placeholder shows until the file exists.

### More About Me: Trolltunga video and a self-turning figure

- **Asked:** compress and loop the Trolltunga video; make the training figure turn slowly on its own with the readings following it.
- **Changed:** the 6.8 s 1080p HEVC clip re-encoded as 960 px H.264 at 24 fps without audio or metadata (7.6 MB to 0.9 MB), saved as assets/more/trolltunga.mp4. The point-cloud figure now turns at 0.2 rad/s, so the side facing the viewer, and the readings, move to the next check-in about every eight seconds; dragging, arrow keys or a date button take over and the turning resumes 4.5 s later; it stays still for reduced-motion users.
- **Checked:** readings advance in order over 24 s; video loads and plays; no script errors.

### More About Me: photos

- **Asked:** use the uploaded photos and adjust the layout where the counts differ.
- **Changed:** 12 uploads (up to 13.8 MB each) resized to at most 1400 px, saved as lowercase .jpg without metadata; originals removed from the current tree, including copies uploaded to the repo root. Hikes now show their own number of items: Fuji three in a row, Trolltunga the video and one photo, the Smokies two, Hehuanshan text only. The two children in the second volunteer photo have their faces blurred. Alt text written for each photo. Fixed a loader bug where hidden lazy images never loaded.
- **Checked:** all 13 photo slots load; no script errors.

### More About Me: judo video and Trolltunga caption

- **Asked:** replace judo photo 3 with a match video; add to the Trolltunga caption that the weather was rough but seeing the fjord was a joy.
- **Changed:** the 7.7 s screen recording (HEVC, 1474 x 836) cropped to 4:3 around the throw and re-encoded as 720 px H.264 without audio or metadata (4.8 MB to 0.1 MB), assets/more/judo-3.mp4, playing muted on a loop in the third slot. Trolltunga caption extended.
- **Checked:** the video loads and plays; no script errors.

### Page transitions

- **Asked (earlier):** option A when leaving the homepage (move in on the chosen pillar), option C between inner pages (a simple fade).
- **Changed:** choosing a pillar or its label on the homepage now hides the labels, lines and header, zooms the orthographic camera up to eight times onto that pillar while it lights up, and lays a paper-coloured veil over it before going to the page (0.84 s); a back navigation restores the homepage. Pages use cross-document view transitions: the old page fades out and the new one rises in over 0.55 s in browsers that support it, and simply loads elsewhere. Both are skipped for reduced-motion users; modifier-clicks still open new tabs.
- **Checked:** zoom frames, navigation, back button; every page loads without script errors.

### Homepage paper and a small staircase on the inner pages

- **Asked:** keep the original homepage staircase but give the homepage the inner pages' grey-white paper and grain, keeping the olive glow; add a small version of the staircase in the hatched sketch style (trial look B), 40 px, at the top centre of About, Work, Projects and More, turning slowly and linking home, without construction lines.
- **Changed:** homepage background now #F1F1F0 with the same multiplied grain as the inner pages, olive glow unchanged. New js/ministairs.js draws the same Penrose ring in three.js with paper tops, hatched sides (two tones) and ink edges, turning once about every 18 s (still for reduced-motion users), inside a link to the homepage centred in the bar (36 px on phones). Fixed a clash where the About page's .more link style also pushed the More page body down 35 px.
- **Checked:** all four inner pages and phone; no script errors.

### Small staircase: no clipping, lighter lines

- **Asked:** the bottom of the small staircase was cut off; lighter lines.
- **Changed:** columns shortened from 7 to 2.4 units and the camera now frames the staircase from its bounds over a full turn, so nothing is cut at any angle; edges at 40% opacity and hatching at 35%.
- **Checked:** five angles at 3x zoom; no script errors.

### More About Me: tagline removed

- **Asked:** remove the line under the title.
- **Changed:** the visible tagline is gone (kept only as the page description for search engines); the network lays out from the title alone.

### More About Me: practice videos on the learning cards

- **Asked:** keep the hover reveal, and play a practice video inside the card when one is chosen (option B).
- **Changed:** four square clips (tennis, skating, snowboarding, calisthenics) trimmed to 8 s at most, 480 x 480 H.264 without audio or metadata (5 to 28 MB down to 0.1 to 0.6 MB), loaded only when first played. A click or Enter plays the clip inside the card with the name over it, and stops any other; clicking again stops it; leaving the section stops all. On touchscreens the first tap reveals the name and the second plays. A small play mark shows on hover.
- **Checked:** desktop hover, play and switch; phone two-tap; no script errors.

### More About Me: misted paper over the calisthenics video

- **Asked:** a misted paper effect on the calisthenics video.
- **Changed:** while it plays, that video is softened (lower saturation and contrast, a little lighter and blurred) under a translucent paper-coloured layer with a fine grain. Applied in CSS, so the video file is unchanged.

### More About Me: emphasis on skeletal muscle

- **Asked:** show skeletal muscle mass in the page colour and ring 25.1 kg in coloured pencil.
- **Changed:** the skeletal muscle row is set in #9F5F58; when the figure reaches the check-in with the highest reading (May 1, 2026, 25.1 kg) a two-pass pencil ring draws itself around the number, beneath it.
- **Checked:** first and last check-ins; no script errors.

### Contact panel: square frame, and on every inner page

- **Asked:** drop the rounded, gradient background of the homepage contact panel for a plain thin frame with square corners; add contact to the bottom-right of Work, Projects & Competitions and More About Me.
- **Changed:** the panel is now a 1px square-cornered frame on paper, with a hairline between email and LinkedIn and an underline on hover. The same contact sits fixed in the bottom-right corner of the three inner pages (below the Projects reading drawer), and its hover colour follows each page's accent.
- **Checked:** homepage, the three pages on desktop and Work on a phone; no script errors.

### Contact panel: no frame, smaller and tighter

- **Asked:** remove the frame; make the email and LinkedIn a little smaller, with less line spacing and a narrower block.
- **Changed:** no border or background, only a soft paper halo behind the text so it stays legible over page content; links at 0.9rem with tight spacing, right-aligned under the Contact button, smaller icons.
- **Checked:** homepage, three inner pages and a phone; no script errors.

### More About Me: trails line

- **Asked:** remove "Choose a marker." after "Four favorite hikes."
- **Changed:** the Trails line now reads "Four favorite hikes."

### SpoonSaver deck: patient name pixelated

- **Asked:** pixelate the patient's name in the full SpoonSaver deck PDF.
- **Changed:** the three places her first name appears (slide 5 title, slide 7 title and table header) are removed from the PDF text layer and covered with a pixelated patch; the document metadata is cleared. The PDF is still not linked from the site.
- **Checked:** the name no longer appears in the extracted text; slides 5 and 7 rendered and inspected.

### Repository history: old SpoonSaver deck removed

- **Asked:** permanently remove the earlier SpoonSaver PDF that showed the patient's name.
- **Changed:** rewrote the history with git filter-repo so every past commit carries the pixelated version instead; force-pushed main. Commit ids changed; commit count, messages, dates and authors are unchanged.
- **Checked:** no commit in the rewritten history contains the old file; the site redeployed successfully.
