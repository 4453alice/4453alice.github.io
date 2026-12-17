import time, html, os
HERE = os.path.dirname(os.path.abspath(__file__))
LAND = open(os.path.join(HERE, 'land.d')).read() if os.path.exists(os.path.join(HERE, 'land.d')) else open('/tmp/land.d').read()
V = time.strftime('%Y%m%d%H%M')
e = lambda s: html.escape(s, quote=True)

def photo(name, alt):
    return f'<figure class="ph" data-src="assets/more/{name}"><span>Photo: {name}</span><img alt="{e(alt)}" hidden></figure>'

JUDOVID = '<figure class="ph vid" data-video="assets/more/judo-3.mp4"><span>Video</span><video muted loop playsinline preload="none" aria-label="Short video of Alice throwing an opponent in a judo match" hidden></video></figure>'

def section(i, sid, kicker, title, teaser, body):
    return f'''
    <section class="me" id="{sid}" aria-labelledby="{sid}-t" hidden>
      <header class="me-head">
        <span class="me-num" aria-hidden="true">{i}</span>
        <div><p class="kick">{kicker}</p><h2 class="name" id="{sid}-t" tabindex="-1">{title}</h2><p class="tease">{teaser}</p></div>
      </header>
      <div class="me-body">{body}
      </div>
    </section>'''

S = []
S.append(section(1, 'ballet', 'Ballet', 'Me at the Barre', 'Ten years of ballet, 2009 to 2018.', '''
        <div class="duo">
          <canvas class="sketch" data-sketch="ballet" role="img" aria-label="A loose pencil sketch of a ballerina turning in place, looping."></canvas>
          <div class="me-text"><p>I studied ballet at Rose Historic Site – Tsai Jui-yueh Dance Research Institute from 2009 to 2018. I loved dancing and still look back fondly on those years.</p></div>
        </div>'''))
S.append(section(2, 'judo', 'Judo', 'Me on the Mat', 'Women’s 52 kg, and three national results in 2025.', '''
        <div class="duo flip-cols">
          <div class="me-text">
            <p>After a car accident in college, I had to stop playing volleyball. I wanted to try a new sport, so I joined the judo team. I came to love how much judo brings together: technique, discipline, conditioning, flexibility, strength, and quick thinking. I’m grateful to Coach Pan (潘明舉) for teaching me and to my teammates for all the hours we spent training together.</p>
          </div>
          <canvas class="sketch wide" data-sketch="judo" role="img" aria-label="A loose pencil sketch of two judoka: one turns in and throws the other with tai-otoshi, looping."></canvas>
        </div>
        <div class="board">
          <p class="kg">52<span>kg</span></p>
          <ol class="results">
            <li><b>Gold</b><span>2025 National Judo Championships</span><i>Kata, Kodokan Goshin Jutsu</i></li>
            <li><b>Silver</b><span>2025 National Judo Championships</span><i>Women’s 52 kg, Open Division</i></li>
            <li><b>5th Place</b><span>2025 National Intercollegiate Athletic Games</span><i>Women’s 52 kg, Open Division</i></li>
          </ol>
        </div>
        <div class="ph-row four">''' + ''.join((JUDOVID if f == 'VID' else photo(f, a)) for f, a in (('judo-1.jpg', 'Alice with her silver medal and a teammate at the 2025 National Judo Championships'), ('judo-2.jpg', 'A throw during a judo match'), ('VID', ''), ('judo-4.jpg', 'The university judo team together on the mat'))) + '</div>'))
S.append(section(3, 'gym', 'Weight Training', 'Me in the Gym', 'Four InBody check-ins on a figure you can turn.', '''
        <div class="me-text wide"><p>I started lifting regularly in 2025. It has made me stronger and given me time to clear my head. I love hitting a new personal record, and I’ve come to enjoy the training itself. While I’m in graduate school in the U.S., I’d like to earn a personal training certification through ISSA or NASM.</p></div>
        <div class="cloud-wrap">
          <div class="cloud" tabindex="0" role="slider" aria-label="Training check-in. Drag, swipe or use the arrow keys to turn the figure." aria-valuemin="1" aria-valuemax="4" aria-valuenow="1" aria-valuetext="February 10, 2025">
            <canvas class="cloud-canvas" aria-hidden="true"></canvas>
            <p class="cloud-hint">Rotate to explore four training check-ins.</p>
          </div>
          <div class="readings" aria-live="polite">
            <div class="dates" role="group" aria-label="Check-in dates">
              <button type="button" data-i="0" aria-pressed="true">Feb 10, 2025</button>
              <button type="button" data-i="1" aria-pressed="false">Apr 27, 2025</button>
              <button type="button" data-i="2" aria-pressed="false">Mar 1, 2026</button>
              <button type="button" data-i="3" aria-pressed="false">May 1, 2026</button>
            </div>
            <p class="r-date"></p>
            <dl class="r-list">
              <div><dt>Body weight</dt><dd><span class="v" data-k="w"></span><span class="u">kg</span><span class="d" data-k="w"></span></dd></div>
              <div class="key"><dt>Skeletal muscle mass</dt><dd><span class="ringed"><span class="v" data-k="m"></span><svg class="pencil-ring" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="pencil-m" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" result="d"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.6" result="grain"/><feComposite in="d" in2="grain" operator="in"/></filter></defs><g filter="url(#pencil-m)"><path pathLength="1" d="M9,23 C6,9 38,3 61,4 C86,5 98,13 96,23 C94,34 67,38 45,37 C21,36 4,31 6,21 C7,14 17,9 30,7"/><path class="second" pathLength="1" d="M12,21 C10,10 40,5 62,6 C84,7 96,14 94,24 C92,33 66,36 46,35 C24,34 7,29 8,20"/></g></svg></span><span class="u">kg</span><span class="d" data-k="m"></span></dd></div>
              <div><dt>Body fat mass</dt><dd><span class="v" data-k="f"></span><span class="u">kg</span><span class="d" data-k="f"></span></dd></div>
              <div><dt>Body fat</dt><dd><span class="v" data-k="p"></span><span class="u">%</span><span class="d" data-k="p"></span></dd></div>
            </dl>
            <p class="r-note">InBody 270. Changes are shown against the previous check-in.</p>
          </div>
        </div>'''))

# loose line drawings for the backs of the learning cards
GLYPH = {
 'Ice Skating': '<path d="M22,18 C24,40 22,52 26,60 L62,60 C70,60 74,54 66,50 L46,44 C42,36 44,24 42,16 Z"/><path d="M16,72 L80,72 C84,72 86,68 84,66"/><path d="M28,62 L28,72 M60,62 L60,72"/><path d="M30,26 L40,26 M30,34 L41,34"/>',
 'Calisthenics': '<path d="M10,14 L86,16"/><path d="M14,10 L14,20 M82,12 L82,22"/><circle cx="48" cy="30" r="6"/><path d="M38,15 L43,26 M58,16 L53,26"/><path d="M48,36 C49,48 47,56 48,62 M48,62 C44,70 42,78 44,86 M48,62 C52,70 56,76 54,86"/>',
 'Snowboarding': '<path d="M8,76 L88,52"/><path d="M14,86 L90,62"/><path d="M84,52 C88,50 92,50 90,54 M86,62 C90,60 94,60 92,64"/><path d="M30,22 L46,80 M60,18 L64,74"/><path d="M42,72 L50,70 M60,68 L68,68"/>',
 'Tennis': '<ellipse cx="38" cy="34" rx="20" ry="25" transform="rotate(-28 38 34)"/><path d="M28,16 L50,52 M22,26 L44,58 M34,10 L56,46 M20,38 L60,32 M22,48 L56,42"/><path d="M50,56 L74,88"/><circle cx="76" cy="28" r="7"/><path d="M70,25 C74,28 76,32 74,35"/>',
}
SLUG = {'Ice Skating': 'skating', 'Calisthenics': 'calisthenics', 'Snowboarding': 'snowboarding', 'Tennis': 'tennis'}
cards = ''.join(f'''
          <figure class="card" data-sport="{SLUG[n]}" tabindex="0" role="button" aria-pressed="false" aria-label="{k:02d}. {n}. Play a short video of me practising.">
            <svg class="fallback" viewBox="0 0 96 96" aria-hidden="true">{GLYPH[n]}</svg>
            <span class="bg" style="background-image:url(assets/more/learn-{SLUG[n]}.jpg)"></span>
            <video muted loop playsinline preload="none" data-src="assets/more/learn-{SLUG[n]}.mp4" aria-hidden="true"></video>
            <span class="no" aria-hidden="true">{k:02d}</span>
            <span class="play" aria-hidden="true"></span>
            <figcaption class="cn">{n}</figcaption>
          </figure>''' for k, n in enumerate(('Ice Skating', 'Calisthenics', 'Snowboarding', 'Tennis'), 1))
S.append(f'''
    <section class="me learn" id="learning" aria-labelledby="learning-t" hidden>
      <header class="me-head">
        <span class="me-num" aria-hidden="true">4</span>
        <div><p class="kick">Learning</p><h2 class="name" id="learning-t" tabindex="-1">Me, Still Learning <span class="wip" aria-label="In progress"><span>In progress</span></span></h2><p class="tease">The sports I’m excited to get better at. Choose one to watch me practise.</p></div>
      </header>
      <div class="me-body">
        <div class="cards">{cards}
        </div>
      </div>
    </section>''')

VIDEO = '<figure class="ph vid" data-video="assets/more/trolltunga.mp4"><span>Video: trolltunga.mp4</span><video muted loop playsinline preload="none" aria-label="Short video from the Trolltunga hike" hidden></video></figure>'
MEDIA = {
  'trolltunga': [VIDEO, ('trolltunga-1.jpg', 'Alice standing on the Trolltunga rock ledge above the lake')],
  'fuji': [('fuji-1.jpg', 'Alice and her family on the Mount Fuji trail'), ('fuji-2.jpg', 'Sunrise from the summit of Mount Fuji above the clouds'), ('fuji-3.jpg', 'Hikers on the upper slopes of Mount Fuji above a sea of clouds')],
  'smokies': [('smokies-1.jpg', 'Alice and a classmate at the Great Smoky Mountains National Park sign'), ('smokies-2.jpg', 'Hikers under the overhang at Alum Cave Bluffs')],
  'hehuanshan': [],
}
def media(h):
    items = MEDIA[h[0]]
    if not items: return ''
    cls = {1: 'one', 2: 'two', 3: 'three'}[len(items)]
    return f'<div class="ph-row {cls}">' + ''.join(m if isinstance(m, str) else photo(*m) for m in items) + '</div>'
hikes = [
  ('trolltunga', 'Trolltunga, Norway', 'August 2025', 'A 28 km day hike that took nine hours. The weather was rough, with wind, rain and fog most of the way, but I was so happy to finally see the fjord from the top.', 518.7, 55.2),
  ('fuji', 'Mount Fuji, Japan', 'July 2025', 'I climbed Mount Fuji with my family, and we watched the sunrise from the summit.', 885.4, 124.0),
  ('smokies', 'Alum Cave Bluffs, Great Smoky Mountains National Park, U.S.', 'November 2026', 'I went hiking with classmates in Tennessee. We checked how much energy we had left and decided to turn around at Alum Cave Bluffs. I’d love to come back and hike all the way to the summit.', 268.2, 123.2),
  ('hehuanshan', 'Hehuanshan, Taiwan', '2023', 'I went on a two-day, overnight hike with friends. The mountain views reminded me how beautiful Taiwan is.', 836.9, 155.2),
]
order = ['hehuanshan', 'fuji', 'trolltunga', 'smokies']
pos = {h[0]: (h[4], h[5]) for h in hikes}
route = ''
for a, b in zip(order, order[1:]):
    (x1, y1), (x2, y2) = pos[a], pos[b]
    route += f'<path class="route" d="M{x1},{y1} Q{(x1+x2)/2:.1f},{min(y1,y2)-abs(x2-x1)*0.18:.1f} {x2},{y2}"/>'
markers = ''.join(f'<g class="pin" data-h="{h[0]}" transform="translate({h[4]},{h[5]})" tabindex="0" role="button" aria-label="{e(h[1])}, {h[2]}"><circle class="halo" r="14"/><circle class="pt" r="5"/></g>' for h in hikes)
hcards = ''.join(f'''<article class="hike" data-h="{h[0]}" hidden>
            <div><p class="h-date">{h[2]}</p><h3>{e(h[1])}</h3><p>{e(h[3])}</p></div>
            {media(h)}
          </article>''' for h in hikes)
grat = ''.join(f'<line x1="{x}" y1="0" x2="{x}" y2="383"/>' for x in range(0, 1001, 125)) + ''.join(f'<line x1="0" y1="{(80-l)/138*383.33:.1f}" x2="1000" y2="{(80-l)/138*383.33:.1f}"/>' for l in (60, 30, 0, -30))
S.append(section(5, 'trails', 'Trails', 'Me on the Trail', 'Four favorite hikes. Choose a marker.', f'''
        <svg class="world" viewBox="0 -10 1000 400" role="group" aria-label="World map with four hikes. Choose a marker.">
          <g class="grat">{grat}</g><path class="land" d="{LAND}"/>{route}{markers}
        </svg>
        <div class="hike-cards"><p class="h-hint">Choose a marker on the map to read about the hike.</p>{hcards}</div>
        <p class="credit">Map data: Natural Earth via world-atlas.</p>'''))
S.append(section(6, 'volunteer', 'Volunteering', 'Me as a Volunteer', 'Two weeks in Saint-Jean-Bonnefonds, France.', '''
        <div class="postcard">
          <div class="pc-photos">''' + photo('volunteer-1.jpg', 'The volunteer team in high-visibility vests after a day of work in Saint-Jean-Bonnefonds') + photo('volunteer-2.jpg', 'Alice making cards with local children; the children’s faces are blurred') + '''</div>
          <div class="pc-text">
            <span class="stamp" aria-hidden="true"><span>Saint-Jean-<br>Bonnefonds</span><b>2023</b></span>
            <p>In the summer of 2023, I wanted to spend time somewhere unfamiliar and take on a role I’d never tried before. I spent two weeks volunteering in Saint-Jean-Bonnefonds, France, where I worked with other volunteers to plan walking routes and make signs so local children could walk to school together more safely.</p>
            <svg class="walk" viewBox="0 0 300 60" aria-hidden="true"><path d="M6,44 C50,10 80,52 122,30 S196,8 236,34 S284,40 294,18"/><circle cx="6" cy="44" r="4"/><circle cx="294" cy="18" r="4"/></svg>
          </div>
        </div>'''))

nodes = [('ballet', 'Me at the Barre', '2009–2018'), ('judo', 'Me on the Mat', '52 kg'), ('gym', 'Me in the Gym', 'since 2025'),
         ('learning', 'Me, Still Learning', 'in progress'), ('trails', 'Me on the Trail', '4 hikes'), ('volunteer', 'Me as a Volunteer', 'summer 2023')]
netlinks = ''.join(f'<a class="node" href="#{n[0]}" data-id="{n[0]}"><span class="nn">{e(n[1])}</span><span class="nd">{e(n[2])}</span></a>' for n in nodes)

page = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>More About Me · Alice Cheng</title>
<meta name="description" content="Outside of work and school, I’m usually moving, learning something new, or somewhere I haven’t been before.">
<meta name="theme-color" content="#f1f1f0">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="css/style.css?v={V}">
<link rel="stylesheet" href="css/about.css?v={V}">
<link rel="stylesheet" href="css/more.css?v={V}">
<script>document.documentElement.classList.add('js')</script>
<script src="js/main.js?v={V}" defer></script>
<script src="js/more.js?v={V}" defer></script>
<script type="module" src="js/pointcloud.js?v={V}"></script>
<script type="module" src="js/ministairs.js?v={V}"></script>
</head>
<body class="about paper more">
<a class="skip" href="#main">Skip to content</a>
<nav class="site-nav" aria-label="Main">
  <a class="brand" href="index.html">Alice Cheng</a>
  <a class="mini-stairs" href="index.html" aria-label="Back to the homepage"><canvas aria-hidden="true"></canvas></a>
  <button type="button" class="menu-button" aria-expanded="false" aria-controls="menu">Menu</button>
  <ul id="menu">
    <li><a href="about.html">About</a></li>
    <li><a href="work.html">Work</a></li>
    <li><a href="projects.html">Projects &amp; Competitions</a></li>
    <li><a href="more.html" aria-current="page">More About Me</a></li>
  </ul>
</nav>

<main id="main" class="more-main">
  <header class="more-intro">
    <h1 class="giant"><a href="more.html" class="home-link">More About Me</a></h1>
  </header>

  <nav class="net" aria-label="Six glimpses">
    <svg class="net-art" aria-hidden="true"><g class="edges"></g><g class="dots"></g></svg>
    {netlinks}
  </nav>
  <p class="net-hint">Choose a dot to take a closer look.</p>

  <div class="stage-panel" id="panel" hidden>
    <div class="panel-bar">
      <button type="button" class="p-back">&larr; All six</button>
      <span class="p-nav"><button type="button" class="p-prev" aria-label="Previous">&larr;</button><span class="p-count" aria-live="polite"></span><button type="button" class="p-next" aria-label="Next">&rarr;</button></span>
    </div>
{''.join(S)}
  </div>
</main>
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
open('more.html', 'w').write(page)
