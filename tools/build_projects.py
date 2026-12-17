import html
P = []
def proj(**k): P.append(k)
A = 'assets/projects/'
proj(slug='awg', num=1, title='AWG Pricing AI Agent', short='AWG Pricing AI Agent', meta='Team Lead · Client Practicum · Fall 2026',
  sections=[('The Challenge', ['A pricing question can sound simple and still leave out something important, such as the product category or time period. Our team is building an AI assistant that helps users explore grocery pricing data and recognizes when a question needs more detail or evidence before it can be answered.']),
            ('My Role', ['I lead a three-person team and translate client requirements into a glossary, worked examples, and rules for when the assistant should answer, ask for clarification, or decline a question. I also clean pricing data in Python and write test questions that cover all three cases. When a test fails, I use the Workbench’s Inspector to trace what the assistant looked up, how it interpreted the question, and where its response went wrong.']),
            ('Example', ['__AWGDEMO__']),
            ('How We Test It', ['In the demo, the model interprets the question and writes the response. Separate checks validate the proposed query, attach required caveats, and verify that the numbers in the response appear in the query results. We use those checks and our own test questions to evaluate whether a rule change improves the behavior across similar questions.'])],
  media=[], links=[])
proj(slug='spoonsaver', num=2, title='Carle Illinois Patient-Centered Health Make-A-Thon', short='SpoonSaver, Health Make-A-Thon', meta='Business team member · 2nd Place · Dec 5–6, 2026',
  sections=[('The Challenge', ['Hosted by the Carle Illinois College of Medicine at the University of Illinois Urbana-Champaign, this two-day Make-A-Thon brought together students from medicine, business, engineering, and design. Each team was paired with a patient and had 24 hours to understand the challenges the patient faced in daily life, explore possible solutions, and build a prototype.']),
            ('My Role', ['As a member of the business team, I helped generate design ideas and brought together input from across the team to decide which concepts to test. I also helped test the prototype against the needs we identified in the patient interviews. For the final pitch, I designed slide visuals to explain how the hardware worked and estimated the U.S. market opportunity across three customer segments.']),
            ('Pitch Deck', ['SpoonSaver is a wearable prototype designed to provide adjustable support for the lower back, pelvis, and hips of people with hypermobile Ehlers-Danlos syndrome (hEDS). It uses sensors to detect movement and muscle activity, then adjusts the firmness of its inflatable supports during everyday tasks such as standing up, lifting, and climbing stairs.'])],
  gal='split right', media=[('slide-10.jpg',1500,844,'Pitch slide: two sensors, muscle activity and movement, decide when the garment firms up.'),
         ('slide-18.jpg',1500,844,'Pitch slide: the U.S. market opportunity across three customer segments.'),
         ('slide-14.jpg',1500,844,'Pitch slide: the companion app shows the effort her body hides.'),
         ('team-at-work.jpg',1400,1050,'The team sketching ideas on a whiteboard during the Make-A-Thon.'),
         ('second-place.jpg',1400,995,'The team holding the second-place cheque at the Make-A-Thon.')],
  links=[])
proj(slug='big-ten', num=3, title='Big Ten Social Media Engagement Analysis', short='Big Ten Social Media Engagement', meta='Data Storytelling Course Project · Fall 2026',
  sections=[('The Challenge', ['Business schools post on LinkedIn and Instagram every week, but it is not clear which posts actually connect with their audiences. Our team collected 574 posts from 8 Big Ten business schools and asked which topics, formats, and post features go with higher engagement, and whether the answer differs by platform.']),
            ('My Role', ['I collected LinkedIn post data for four schools with AI-assisted collection in Claude, then checked each post against the school’s page for accuracy. For the final phase, I built the charts and the interactive Tableau dashboard, and I independently produced and revised the full final report we submitted.']),
            ('How We Analyzed It', ['We measured engagement as likes plus comments divided by followers, so schools of different sizes can be compared fairly. We cleaned and coded the posts in Python (pandas) and estimated log-linear regression models with school fixed effects and robust confidence intervals in Python (statsmodels). We then verified the results independently in Wolfram Mathematica. I built a Tableau dashboard with a platform toggle, so readers can compare LinkedIn and Instagram side by side. The final report was produced in PowerPoint.'])],
  media=[('slide-08.jpg',1600,900,'Report page: topic effects on engagement, LinkedIn compared with Instagram.'),
         ('slide-15.jpg',1600,900,'Report page: the interactive Tableau dashboard.'),
         ('slide-01.jpg',1600,900,'Report cover: Big Ten Social Media Engagement.')], gal='lead-wide',
  links=[('View the final report (PDF)', A+'big-ten/big-ten-report.pdf'),
         ('Explore the Tableau dashboard', 'https://public.tableau.com/app/profile/alice.cheng7306/viz/BigTenLinkedInvsInstagramEngagement/finaldashboard')])
proj(slug='prudential', num=4, title='AI-Powered Maternity Protection Insurance', short='AI-Powered Maternity Insurance', meta='Prudential Innovation Lab Competition (Hackathon) · Team Lead · 2nd Place · Mar–Jul 2025',
  sections=[('The Challenge', ['Women face real gaps in insurance coverage across the fertility and pregnancy journey, from egg-freezing to postpartum, yet most products stay static and only pay out after something goes wrong. Our team set out to design a product that supports women earlier and more actively, competing against 200 proposals.']),
            ('My Role', ['As team lead of a three-person cross-disciplinary team, I set the product direction, integrated each member’s work into one coherent pitch, and kept the team aligned through to the final presentation. I focused on framing the concept and building a product that started from a genuine, underserved need.']),
            ('How We Designed It', ['We built a participatory insurance product powered by AI-driven risk assessment, scoring pregnancy-related risks to recommend tiered coverage and offering risk warnings and health guidance along the way rather than only paying out after the fact. To keep it trustworthy, we grounded the risk scoring in cited clinical sources and built in explainable AI so a user could understand why her score changed. The work placed 2nd among 200 proposals and secured a USD 3,000 development grant.'])],
  gal='lead3 small right', media=[('award-stage.jpg',1400,936,'Winning teams on stage at the Prudential Innovation Lab awards.'),
         ('team.jpg',1400,1049,'The team celebrating with the second-place award.'),
         ('pitch-2.jpg',1400,644,'The team presenting together during the final pitch.'),
         ('pitch-1.jpg',1400,644,'Alice delivering the final pitch on stage.')],
  caption='Delivering our final pitch at the Prudential Innovation Lab Competition, where we placed 2nd among 200 teams.', links=[])
proj(slug='a-day-in-sugar', num=5, title='A Day in Sugar: An Interactive Guide to What You’re Really Eating', short='A Day in Sugar', meta='Course Project · Interactive Health Education Website',
  sections=[('The Challenge', ['In Taiwan, sugar is everywhere. Bubble tea is practically a daily habit, and even without it, we take in far more refined sugar across three meals than we realize. A single 700ml cup of full-sugar bubble tea holds nearly 62 grams of sugar, already past the WHO’s recommended daily limit of 25 grams. Yet most people have no concrete sense of how much sugar they actually consume in a day, and few resources explain it in a way that is simple and easy to grasp.']),
            ('My Motivation', ['I only understood how serious refined sugar can be after I started training and paying attention to my diet over the past couple of years. Its effects are slow and invisible, from the way sugar creates cravings to the chronic inflammation it quietly drives, and by the time the body shows signs, it is often late. I wanted to build something that helps people see these choices clearly while they are still young and have the room to choose.']),
            ('What I Designed', ['I created a clean, data-driven interactive website that walks users through a single day on a timeline, from breakfast to lunch to dinner, revealing the surprising amount of hidden sugar in everyday meals along the way. Each point compares intake against WHO and Taiwan health authority guidelines and offers healthier alternatives. The goal is not to ask anyone to cut sugar completely, but to help people see their own choices, and what those choices add up to.'])],
  media=[('slide-01.jpg',1600,900,'Project cover: Sweet Trap, the sugar you don’t see.'),
         ('slide-02.jpg',1600,900,'Concept slide: the interactive health education website, its audience and motivation.'),
         ('slide-04.jpg',1600,900,'Interface design: breakfast, lunch and dinner screens along the day’s timeline.')],
  links=[('Try the Figma prototype', 'https://www.figma.com/proto/fU2QzdmUEY4uipjncsCvJl/%E6%9C%9F%E6%9C%AB%E5%B0%88%E6%A1%88frame1--Copy-?node-id=14-143&t=mLF8T3PTpW3QPshY-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=14%3A143&show-proto-sidebar=1'),
         ('View the project deck (PDF)', A+'a-day-in-sugar/a-day-in-sugar-deck.pdf')])
proj(slug='red-cross', num=6, title='Red Cross Integrated Marketing Collaboration', short='Red Cross Marketing Collaboration', meta='University–NGO Partnership Project · 2nd Place · Oct–Dec 2025',
  sections=[('The Challenge', ['The Red Cross wanted to raise both donations and volunteer numbers. Our audience research surfaced the real bottleneck, that even people willing to give often did not know what the organization actually did, so the deeper problem was low familiarity and affinity long before the moment of donation, not persuasion at it.']),
            ('How We Designed It', ['We reframed the brief around volunteer growth to steadily build awareness and affinity, which would strengthen donations over time. For the campaign, we partnered with Uber as the channel and turned disaster preparedness into something people would actually want to try. Users play a lighthearted “disaster prep supermarket” game, racing against a timer to pick the right emergency supplies, then move straight from the game into Uber Eats to add a Red Cross recommended emergency kit to their cart in one click.',
                                    'By pairing a familiar, convenient channel with a playful experience, we closed the gap between knowing preparedness matters and actually doing it. Our proposal placed 2nd, and the Red Cross team valued the creativity and the reasoning behind it.'])],
  gal='column right', media=[('prep-game.jpg',1400,793,'Campaign concept: the disaster prep supermarket game, picking emergency supplies against a timer.'),
         ('uber-kit.jpg',1400,790,'Campaign concept: adding a Red Cross recommended emergency kit in Uber Eats in one click.')],
  links=[])
proj(slug='academic-performance', num=7, title='Factors Influencing Academic Performance', short='What Shapes Academic Performance', meta='Selected for the AI Innofest Exhibition · Oct–Dec 2024',
  sections=[('The Challenge', ['Student performance is shaped by many factors at once, from family background and study habits to social life and health, but it is hard to tell which ones actually matter most. Using a public dataset of 5,000-plus student records, we set out to identify the strongest predictors of final grades and to build a model that could flag students at academic risk early.']),
            ('How We Analyzed It', ['We cleaned and prepared the data in RapidMiner, then used linear regression to rank how strongly each factor related to final grades. We trained and compared four models, Linear Regression, Random Forest, Gradient Boosted Trees, and Neural Net, using cross-validation to keep the results reliable on a relatively small sample. The Neural Net performed best and became our final prediction model. Our analysis was selected for the university’s AI Innofest Exhibition, a showcase of 100 student AI projects.'])],
  gal='fold right', media=[('poster.jpg',1130,1600,'The exhibition poster: the secret behind the grades, what really shapes your academic performance.')],
  links=[])

RING = ('<span class="ring">25 grams<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">'
  '<defs><filter id="pencil" x="-10%" y="-30%" width="120%" height="160%">'
  '<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" result="n"/>'
  '<feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" result="d"/>'
  '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.6" result="grain"/>'
  '<feComposite in="d" in2="grain" operator="in"/></filter></defs>'
  '<g filter="url(#pencil)"><path pathLength="1" d="M9,23 C6,9 38,3 61,4 C86,5 98,13 96,23 C94,34 67,38 45,37 C21,36 4,31 6,21 C7,14 17,9 30,7"/>'
  '<path class="second" pathLength="1" d="M12,21 C10,10 40,5 62,6 C84,7 96,14 94,24 C92,33 66,36 46,35 C24,34 7,29 8,20"/></g></svg></span>')
TAGS = {'awg': 'Client Practicum', 'spoonsaver': '2nd Place', 'big-ten': 'Data Storytelling', 'prudential': '2nd of 200 Proposals', 'a-day-in-sugar': 'Interactive Website', 'red-cross': '2nd Place', 'academic-performance': 'AI Innofest Exhibition'}
e = lambda s: html.escape(s, quote=True)
def article(p):
    out = [f'<article class="project" id="{p["slug"]}" data-num="{p["num"]}" hidden aria-labelledby="{p["slug"]}-title">',
           f'  <header class="p-head"><span class="p-num">{p["num"]}</span><div><h2 id="{p["slug"]}-title">{e(p["title"])}</h2><p class="p-meta">{e(p["meta"])}</p></div></header>']
    for label, paras in p['sections']:
        body = []
        for t in paras:
            if t == '__AWGDEMO__':
                body.append('<p class="p-sub">When the Data Can Show What Changed</p>\n      <figure class="p-shot p-demo"><img src="assets/projects/awg/demo.jpg" width="1000" height="774" loading="lazy" alt="Demo of the pricing assistant answering how a product category&#39;s tier mix moved over six quarters: a written answer, a table by quarter and brand tier, its stated assumptions, and an Inspector panel. The answer and figures are blurred to protect client data."><figcaption>Client figures blurred.</figcaption></figure>')
            else:
                para = e(t).replace('25 grams', RING)
                body.append(f'<p>{para}</p>')
        out.append(f'  <section class="p-sec"><h3>{e(label)}</h3><div class="p-body">\n      ' + '\n      '.join(body) + '\n  </div></section>')
    if p['media']:
        figs = []
        for f, w, h, alt in p['media']:
            src = A + p['slug'] + '/' + f
            figs.append(f'    <figure class="p-shot"><img src="{src}" width="{w}" height="{h}" loading="lazy" alt="{e(alt)}"></figure>')
        cap = f'\n    <p class="p-cap">{e(p["caption"])}</p>' if p.get('caption') else ''
        g = f'  <div class="p-gallery n{len(p["media"])} {p.get("gal", "")}">\n' + '\n'.join(figs) + '\n  </div>' + cap
        if 'fold' in p.get('gal', ''):   # the reader chooses whether to open it
            sid = p['slug'] + '-media'
            g = (f'  <button type="button" class="toggle p-fold" aria-expanded="false" aria-controls="{sid}">View the exhibition poster<span class="plus" aria-hidden="true"></span></button>\n'
                 f'  <div class="collapse" id="{sid}"><div class="collapse-inner">\n{g}\n  </div></div>')
        out.append(g)
    if p['links']:
        out.append('  <ul class="p-links">' + ''.join(f'<li><a href="{e(u)}"{" target=\"_blank\" rel=\"noopener\"" if u.startswith("http") else ""}>{e(t)}</a></li>' for t, u in p['links']) + '</ul>')
    out.append('</article>')
    return '\n'.join(out)

stations = '\n'.join(f'      <a class="stop" href="#{p["slug"]}" data-num="{p["num"]}" aria-controls="drawer"><span class="n">{p["num"]}</span><span class="t">{e(p["short"])}</span><span class="m">{e(TAGS[p["slug"]])}</span></a>' for p in P)

page = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Projects &amp; Competitions · Alice Cheng</title>
<meta name="description" content="How I’ve applied research and analysis to business problems.">
<meta name="theme-color" content="#f1f1f0">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="css/style.css?v=VER">
<link rel="stylesheet" href="css/about.css?v=VER">
<link rel="stylesheet" href="css/projects.css?v=VER">
<script>document.documentElement.classList.add('js')</script>
<script src="js/main.js?v=VER" defer></script>
<script src="js/projects.js?v=VER" defer></script>
<script type="module" src="js/ministairs.js?v=VER"></script>
</head>
<body class="about paper projects">
<a class="skip" href="#main">Skip to content</a>
<nav class="site-nav" aria-label="Main">
  <a class="brand" href="index.html">Alice Cheng</a>
  <a class="mini-stairs" href="index.html" aria-label="Back to the homepage"><canvas aria-hidden="true"></canvas></a>
  <button type="button" class="menu-button" aria-expanded="false" aria-controls="menu">Menu</button>
  <ul id="menu">
    <li><a href="about.html">About</a></li>
    <li><a href="work.html">Work</a></li>
    <li><a href="projects.html" aria-current="page">Projects &amp; Competitions</a></li>
    <li><a href="more.html">More About Me</a></li>
  </ul>
</nav>

<main id="main" class="proj-main">
  <header class="proj-intro">
    <h1 class="giant">Projects &amp; Competitions</h1>
    <div class="intro-side">
      <p class="tagline">How I’ve applied research and analysis to business problems.</p>
      <p class="map-hint">Seven stops along a golden spiral. Choose one to open it.</p>
    </div>
  </header>

  <section class="map" aria-label="Seven projects">
    <svg class="map-art" viewBox="0 0 1000 618" aria-hidden="true"></svg>
    <nav class="stops" aria-label="Projects">
{stations}
    </nav>
  </section>
</main>

<div class="drawer-veil" hidden></div>
<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Project details" hidden>
  <div class="drawer-bar">
    <button type="button" class="d-prev" aria-label="Previous project">&larr;</button>
    <span class="d-count" aria-live="polite"></span>
    <button type="button" class="d-next" aria-label="Next project">&rarr;</button>
    <button type="button" class="d-close" aria-label="Close">Close <span aria-hidden="true">&times;</span></button>
  </div>
  <div class="drawer-scroll">
{chr(10).join(article(p) for p in P)}
  </div>
</aside>
  <div class="contact contact-float">
    <button class="contact-button" type="button" aria-expanded="false" aria-controls="contact-panel">Contact <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 6.5 12 13l8.5-6.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 10.5V17M8 7.3v.2M11.5 17v-6.5M11.5 13.5c0-1.8 1.1-3 2.6-3s2.4 1 2.4 2.8V17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
    <ul class="contact-panel" id="contact-panel" hidden>
      <li><a href="mailto:4453alice@gmail.com"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 6.5 12 13l8.5-6.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span>4453alice@gmail.com</span></a></li>
      <li><a href="https://linkedin.com/in/alice-chengg"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 10.5V17M8 7.3v.2M11.5 17v-6.5M11.5 13.5c0-1.8 1.1-3 2.6-3s2.4 1 2.4 2.8V17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><span>LinkedIn</span></a></li>
    </ul>
  </div>
</body>
</html>
'''
import time
open('projects.html', 'w').write(page.replace('VER', time.strftime('%Y%m%d%H%M')))
