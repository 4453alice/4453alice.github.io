import time, html
LAND = open('tools/land.d').read()
V = time.strftime('%Y%m%d%H%M')
e = lambda s: html.escape(s, quote=True)

def photo(name, alt, cls=''):
    return f'<figure class="ph {cls}" data-src="assets/more/{name}"><span>Photo: {name}</span><img alt="{e(alt)}" hidden></figure>'

def section(i, sid, kicker, title, teaser, body, cls=''):
    return f'''
  <section class="me {cls}" id="{sid}" aria-labelledby="{sid}-t">
    <header class="me-head">
      <span class="me-num" aria-hidden="true">{i}</span>
      <button type="button" class="me-title" id="{sid}-t" aria-expanded="false" aria-controls="{sid}-body">
        <span class="kick">{kicker}</span>
        <span class="name">{title}</span>
        <span class="tease">{teaser}</span>
        <span class="plus" aria-hidden="true"></span>
      </button>
    </header>
    {body}
  </section>'''

ballet = section(1, 'ballet', 'Ballet', 'Me at the Barre', 'Ten years of ballet, 2009 to 2018.', '''
    <div class="me-grid">
      <canvas class="sketch" data-sketch="ballet" width="460" height="420" role="img" aria-label="A loose pencil sketch of a ballerina turning in place, looping."></canvas>
      <div class="collapse" id="ballet-body"><div class="collapse-inner"><div class="me-text">
        <p>I studied ballet at Rose Historic Site – Tsai Jui-yueh Dance Research Institute from 2009 to 2018. I loved dancing and still look back fondly on those years.</p>
      </div></div></div>
    </div>''', 'left')

judo = section(2, 'judo', 'Judo', 'Me on the Mat', 'Women’s 52 kg, and three national results in 2025.', '''
    <div class="me-grid">
      <div class="collapse" id="judo-body"><div class="collapse-inner"><div class="me-text">
        <p>After a car accident in college, I had to stop playing volleyball. I wanted to try a new sport, so I joined the judo team. I came to love how much judo brings together: technique, discipline, conditioning, flexibility, strength, and quick thinking. I’m grateful to Coach Pan (潘明舉) for teaching me and to my teammates for all the hours we spent training together.</p>
        <div class="board">
          <p class="kg">52<span>kg</span></p>
          <ol class="results">
            <li><b>Gold</b><span>2025 National Judo Championships</span><i>Kata, Kodokan Goshin Jutsu</i></li>
            <li><b>Silver</b><span>2025 National Judo Championships</span><i>Women’s 52 kg, Open Division</i></li>
            <li><b>5th Place</b><span>2025 National Intercollegiate Athletic Games</span><i>Women’s 52 kg, Open Division</i></li>
          </ol>
        </div>
        <div class="ph-row four">''' + ''.join(photo(f'judo-{n}.jpg', f'Judo photo {n}') for n in range(1, 5)) + '''</div>
      </div></div></div>
      <canvas class="sketch" data-sketch="judo" width="520" height="420" role="img" aria-label="A loose pencil sketch of two judoka: one turns in and throws the other with tai-otoshi, looping."></canvas>
    </div>''', 'right')

gym = section(3, 'gym', 'Weight Training', 'Me in the Gym', 'Four InBody check-ins on a figure you can turn.', '''
    <div class="collapse" id="gym-body"><div class="collapse-inner">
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
            <div><dt>Skeletal muscle mass</dt><dd><span class="v" data-k="m"></span><span class="u">kg</span><span class="d" data-k="m"></span></dd></div>
            <div><dt>Body fat mass</dt><dd><span class="v" data-k="f"></span><span class="u">kg</span><span class="d" data-k="f"></span></dd></div>
            <div><dt>Body fat</dt><dd><span class="v" data-k="p"></span><span class="u">%</span><span class="d" data-k="p"></span></dd></div>
          </dl>
          <p class="r-note">InBody 270. Changes are shown against the previous check-in.</p>
        </div>
      </div>
    </div></div>''', 'full')

learning = f'''
  <section class="me learn" id="learning" aria-labelledby="learning-t">
    <header class="me-head">
      <span class="me-num" aria-hidden="true">4</span>
      <button type="button" class="card" id="learning-t" aria-pressed="false" aria-label="Me, Still Learning. In progress. Show what I am learning.">
        <span class="card-in">
          <span class="face front">
            <span class="kick">Learning</span>
            <span class="name">Me, Still Learning</span>
            <span class="wip">In progress</span>
            <span class="tap">Turn the card</span>
          </span>
          <span class="face back">
            <span class="kick">These are the sports I’m excited to get better at</span>
            <span class="acts"><span>Ice Skating</span><span>Calisthenics</span><span>Skiing</span><span>Tennis</span></span>
          </span>
        </span>
      </button>
    </header>
  </section>'''

hikes = [
  ('trolltunga', 'Trolltunga, Norway', 'August 2025', 'A 28 km day hike that took nine hours.', 518.7, 55.2),
  ('fuji', 'Mount Fuji, Japan', 'July 2025', 'I climbed Mount Fuji with my family, and we watched the sunrise from the summit.', 885.4, 124.0),
  ('smokies', 'Alum Cave Bluffs, Great Smoky Mountains National Park, U.S.', 'November 2026', 'I went hiking with classmates in Tennessee. We checked how much energy we had left and decided to turn around at Alum Cave Bluffs. I’d love to come back and hike all the way to the summit.', 268.2, 123.2),
  ('hehuanshan', 'Hehuanshan, Taiwan', '2023', 'I went on a two-day, overnight hike with friends. The mountain views reminded me how beautiful Taiwan is.', 836.9, 155.2),
]
order = ['hehuanshan', 'fuji', 'trolltunga', 'smokies']
pos = {h[0]: (h[4], h[5]) for h in hikes}
route = ''
for a, b in zip(order, order[1:]):
    (x1, y1), (x2, y2) = pos[a], pos[b]
    mx, my = (x1 + x2) / 2, min(y1, y2) - abs(x2 - x1) * 0.18
    route += f'<path class="route" d="M{x1},{y1} Q{mx:.1f},{my:.1f} {x2},{y2}"/>'
markers = ''.join(f'<g class="pin" data-h="{h[0]}" transform="translate({h[4]},{h[5]})" tabindex="0" role="button" aria-label="{e(h[1])}, {h[2]}"><circle class="halo" r="14"/><circle class="pt" r="5"/></g>' for h in hikes)
cards = ''.join(f'''<article class="hike" data-h="{h[0]}" hidden>
          <p class="h-date">{h[2]}</p><h3>{e(h[1])}</h3><p>{e(h[3])}</p>
          <div class="ph-row two">{photo(h[0] + '-1.jpg', h[1] + ' photo 1')}{photo(h[0] + '-2.jpg', h[1] + ' photo 2')}</div>
        </article>''' for h in hikes)
grat = ''.join(f'<line x1="{x}" y1="0" x2="{x}" y2="383" />' for x in range(0, 1001, 125)) + ''.join(f'<line x1="0" y1="{y:.1f}" x2="1000" y2="{y:.1f}" />' for y in [ (80 - lat) / 138 * 383.33 for lat in (60, 30, 0, -30)])
trails = section(5, 'trails', 'Trails', 'Me on the Trail', 'Four favorite hikes, on a map.', f'''
    <div class="collapse" id="trails-body"><div class="collapse-inner">
      <div class="map-wrap">
        <svg class="world" viewBox="0 -10 1000 400" role="group" aria-label="World map with four hikes. Choose a marker.">
          <g class="grat">{grat}</g>
          <path class="land" d="{LAND}"/>
          {route}
          {markers}
        </svg>
        <div class="hike-cards">
        <p class="h-hint">Choose a marker to read about the hike.</p>
        {cards}
        </div>
      </div>
      <p class="credit">Map data: Natural Earth via world-atlas.</p>
    </div></div>''', 'full')

vol = section(6, 'volunteer', 'Volunteering', 'Me as a Volunteer', 'Two weeks in Saint-Jean-Bonnefonds, France.', '''
    <div class="collapse" id="volunteer-body"><div class="collapse-inner">
      <div class="postcard">
        <div class="pc-photos">''' + photo('volunteer-1.jpg', 'Volunteering in Saint-Jean-Bonnefonds, photo 1') + photo('volunteer-2.jpg', 'Volunteering in Saint-Jean-Bonnefonds, photo 2') + '''</div>
        <div class="pc-text">
          <span class="stamp" aria-hidden="true"><span>Saint-Jean-<br>Bonnefonds</span><b>2023</b></span>
          <p>In the summer of 2023, I wanted to spend time somewhere unfamiliar and take on a role I’d never tried before. I spent two weeks volunteering in Saint-Jean-Bonnefonds, France, where I worked with other volunteers to plan walking routes and make signs so local children could walk to school together more safely.</p>
          <svg class="walk" viewBox="0 0 300 60" aria-hidden="true"><path d="M6,44 C50,10 80,52 122,30 S196,8 236,34 S284,40 294,18"/><circle cx="6" cy="44" r="4"/><circle cx="294" cy="18" r="4"/></svg>
        </div>
      </div>
    </div></div>''', 'right')

nodes = [('ballet', 'Me at the Barre', '2009–2018', 150, 120), ('judo', 'Me on the Mat', '52 kg', 395, 70), ('gym', 'Me in the Gym', 'since 2025', 640, 140),
         ('learning', 'Me, Still Learning', 'in progress', 860, 60), ('trails', 'Me on the Trail', '4 hikes', 250, 290), ('volunteer', 'Me as a Volunteer', 'summer 2023', 735, 300)]
edges = [(0,1),(1,2),(2,3),(0,4),(1,4),(1,5),(2,5),(3,5),(4,5),(0,2),(2,4),(3,2)]
nodexy = [(n[3], n[4]) for n in nodes]
net = ''.join(f'<line x1="{nodexy[a][0]}" y1="{nodexy[a][1]}" x2="{nodexy[b][0]}" y2="{nodexy[b][1]}"/>' for a, b in edges)
netdots = ''.join(f'<circle cx="{x}" cy="{y}" r="6"/>' for x, y in nodexy)
netlinks = ''.join(f'<a class="node" href="#{n[0]}" style="left:{n[3]/10}%;top:{n[4]/3.6}%"><span class="nn">{e(n[1])}</span><span class="nd">{e(n[2])}</span></a>' for n in nodes)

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
</head>
<body class="about paper more">
<a class="skip" href="#main">Skip to content</a>
<nav class="site-nav" aria-label="Main">
  <a class="brand" href="index.html">Alice Cheng</a>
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
    <h1 class="giant">More About Me</h1>
    <p class="tagline">Outside of work and school, I’m usually moving, learning something new, or somewhere I haven’t been before.</p>
  </header>

  <nav class="net" aria-label="Sections">
    <svg viewBox="0 0 1000 360" aria-hidden="true"><g class="edges">{net}</g><g class="dots">{netdots}</g></svg>
    {netlinks}
  </nav>
{ballet}
{judo}
{gym}
{learning}
{trails}
{vol}

  <footer class="block outro">
    <div class="hello">
      <p class="spaced small">Thanks for stopping by</p>
      <p class="reach"><span class="end-dot" aria-hidden="true"><span class="ball"></span><span class="shadow"></span></span><a href="about.html">Back to About</a></p>
    </div>
  </footer>
</main>
</body>
</html>
'''
open('more.html', 'w').write(page)
