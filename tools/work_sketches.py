"""Generate loose, architectural-sketch SVGs for the Work page."""
import base64, math, random

FONT = base64.b64encode(open('tools/architects-daughter-latin-400-normal.woff2','rb').read()).decode()
INK, SOFT, HI, BLUE = '#2b2620', '#6b645a', '#ffe600', '#435d73'

class S:
    def __init__(self, w, h, seed, title):
        self.w, self.h, self.r, self.title = w, h, random.Random(seed), title
        self.under, self.body = [], []
    def j(self, a=1.0): return self.r.uniform(-a, a)
    def stroke(self, pts, width=1.3, color=INK, op=1, layer=None):
        d = 'M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts)
        (layer if layer is not None else self.body).append(
            f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round" opacity="{op}"/>')
    def line(self, x1, y1, x2, y2, width=1.3, color=INK, over=6, passes=1, op=1):
        L = math.hypot(x2 - x1, y2 - y1) or 1
        ux, uy = (x2 - x1) / L, (y2 - y1) / L
        for p in range(passes):
            o1, o2 = over * self.r.uniform(0.2, 1.1), over * self.r.uniform(0.2, 1.1)
            a = (x1 - ux * o1 + self.j(0.8), y1 - uy * o1 + self.j(0.8))
            b = (x2 + ux * o2 + self.j(0.8), y2 + uy * o2 + self.j(0.8))
            n = max(2, int(L / 40))
            pts = [a]
            for k in range(1, n):
                t = k / n
                pts.append((a[0] + (b[0] - a[0]) * t - uy * self.j(0.9), a[1] + (b[1] - a[1]) * t + ux * self.j(0.9)))
            pts.append(b)
            self.stroke(pts, width * (1 if p == 0 else 0.7), color, op * (1 if p == 0 else 0.6))
    def box(self, x, y, w, h, width=1.4, over=7, ticks=True):
        self.line(x, y, x + w, y, width, over=over); self.line(x + w, y, x + w, y + h, width, over=over)
        self.line(x + w, y + h, x, y + h, width, over=over); self.line(x, y + h, x, y, width, over=over)
        if ticks:
            for cx, cy in ((x, y), (x + w, y + h)):
                self.line(cx - 4, cy + 4, cx + 4, cy - 4, 0.9, over=0)
    def slab(self, x, y, w, h, d=14, width=1.4, hatch_side=True):
        """a flat box seen slightly from above: front face plus top and side"""
        self.box(x, y, w, h, width)
        self.line(x, y, x + d, y - d * 0.7, width * 0.9, over=3)
        self.line(x + w, y, x + w + d, y - d * 0.7, width * 0.9, over=3)
        self.line(x + d, y - d * 0.7, x + w + d, y - d * 0.7, width * 0.9, over=4)
        self.line(x + w + d, y - d * 0.7, x + w + d, y + h - d * 0.7, width * 0.9, over=3)
        self.line(x + w, y + h, x + w + d, y + h - d * 0.7, width * 0.9, over=2)
        if hatch_side:
            for k in range(0, int(h), 4):
                self.line(x + w + 2, y + k + 3, x + w + d - 2, y + k - d * 0.7 + 6, 0.7, over=0, op=0.7)
    def hatch(self, x, y, w, h, gap=5, ang=1.0, width=0.8, op=0.75):
        k = -h
        while k < w:
            x1, y1, x2, y2 = x + k, y + h, x + k + h * ang, y
            # clip to the box
            if x1 < x: y1 -= (x - x1) / ang; x1 = x
            if x2 > x + w: y2 += (x2 - x - w) / ang; x2 = x + w
            if y1 > y2: self.line(x1, y1, x2, y2, width, over=1.5, op=op)
            k += gap
    def highlight(self, x, y, w, h):
        pts = [(x + self.j(2), y + h * 0.5 + self.j(2))]
        for k in range(1, 5): pts.append((x + w * k / 4 + self.j(3), y + h * 0.5 + self.j(2.5)))
        self.stroke(pts, h, HI, 0.75, self.under)
    def circle(self, cx, cy, r, width=1.3, color=INK, turns=1.15):
        pts, n, a0 = [], 28, self.r.uniform(0, 6.28)
        for k in range(int(n * turns) + 1):
            a = a0 + 2 * math.pi * k / n
            rr = r * (1 + 0.06 * math.sin(k * 0.7) + self.j(0.03))
            pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a) * 0.92))
        self.stroke(pts, width, color)
    def arrow(self, pts, width=1.5, color=INK, head=9):
        """a hand-drawn curve through three points (start, bend, end) with an open head"""
        (x0, y0), (cx, cy), (x1, y1) = pts
        P = []
        for k in range(41):
            t = k / 40
            x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1
            y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1
            P.append((x + self.j(0.35), y + self.j(0.35)))
        self.stroke(P, width, color)
        ang = math.atan2(y1 - P[-5][1], x1 - P[-5][0])
        for sgn in (-1, 1):
            a = ang + math.pi + sgn * 0.45
            self.line(x1, y1, x1 + head * math.cos(a), y1 + head * math.sin(a), width, color, over=0)
    def text(self, x, y, t, size=15, color=INK, rot=0, anchor='start'):
        tr = f' transform="rotate({rot} {x} {y})"' if rot else ''
        self.body.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" text-anchor="{anchor}"{tr}>{t}</text>')
    def scribble(self, x, y, w, rows=3, gap=9, width=1.1, op=0.55):
        for k in range(rows):
            ww = w * self.r.uniform(0.6, 1.0)
            pts = [(x + i, y + k * gap + 1.5 * math.sin(i / 5 + k) + self.j(0.4)) for i in range(0, int(ww), 4)]
            self.stroke(pts, width, SOFT, op)
    def save(self, path, desc):
        out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}">',
               f'<title>{self.title}</title><desc>{desc}</desc>',
               "<style>@font-face{font-family:AD;src:url(data:font/woff2;base64," + FONT + ") format('woff2');}text{font-family:AD,'Comic Sans MS',cursive;}</style>",
               '<g style="mix-blend-mode:multiply">', *self.under, '</g>', *self.body, '</svg>']
        open(path, 'w').write('\n'.join(out))

# ---------- Atrium ----------
a = S(560, 400, 21, 'Atrium sketch')
a.text(24, 34, 'ATRIUM', 22); a.text(112, 34, '— a course that adapts to you', 14, SOFT)
# your choices: a small card with four tags
a.box(28, 78, 132, 150)
a.text(38, 70, 'your choices', 14, SOFT, -3)
for i, t in enumerate(['beginner', 'grad student', 'marketing', 'step by step']):
    yy = 106 + i * 32
    if i in (0, 2, 3): a.highlight(40, yy - 13, len(t) * 7.6, 12)
    a.text(42, yy, t, 14)
    a.line(40, yy + 7, 40 + len(t) * 7.4, yy + 7, 0.6, SOFT, over=1, op=0.5)
# big swoop to the lesson
a.arrow([(165, 156), (200, 112), (246, 132)], 1.6, INK)
a.text(178, 108, 'reshapes', 13, SOFT, -8)
# lesson: a slab with three bands
a.slab(255, 92, 170, 190, 16)
a.text(266, 118, 'lesson 3', 15); a.text(266, 134, 'refining prompts', 12, SOFT)
for i, (lab, w) in enumerate([('explain', 70), ('example', 74), ('activity', 76)]):
    yy = 168 + i * 38
    a.line(262, yy - 20, 418, yy - 20, 0.7, SOFT, over=2, op=0.6)
    a.highlight(266, yy - 10, w, 13)
    a.text(268, yy, lab, 14)
    a.scribble(350, yy - 9, 60, rows=2, gap=8)
a.text(450, 186, 'plain words', 12, SOFT, 4)
a.text(450, 224, 'a marketing', 12, SOFT, 4); a.text(450, 238, 'example', 12, SOFT, 4)
a.text(450, 266, 'one step', 12, SOFT, 4); a.text(450, 280, 'at a time', 12, SOFT, 4)
# path: stepping blocks, first one marked
a.arrow([(336, 296), (336, 340), (282, 346)], 1.4, INK)
for i in range(5):
    x = 60 + i * 44; y = 362 - i * 10
    a.box(x, y - 16, 36, 16 + i * 10, 1.1, over=4, ticks=False)
a.highlight(58, 344, 40, 16)
a.text(60, 386, 'start here', 13, INK, -2)
a.text(286, 372, 'same order,', 13, SOFT); a.text(286, 388, 'your pace', 13, SOFT)
a.save('./assets/work/atrium.svg',
       'Loose sketch: four of the learner\'s choices (beginner, graduate student, marketing, step by step) lead by an arrow to a lesson whose explanation, example and activity are highlighted as the parts that change; below, a row of stepping blocks marks where the learning path starts.')

# ---------- Sondeo ----------
b = S(560, 400, 8, 'Sondeo sketch')
b.text(24, 34, 'SONDEO', 22); b.text(118, 34, '— practise the interview first', 14, SOFT)
# mode switch
for i, t in enumerate(['text', 'voice', 'video']):
    b.text(34 + i * 58, 78, t, 14, INK if i == 1 else SOFT)
b.circle(112, 72, 24, 1.2)
# conversation
b.box(28, 96, 210, 150)
b.text(40, 124, 'you', 12, SOFT)
b.highlight(72, 112, 150, 14)
b.text(74, 124, '"would you use an app', 13); b.text(74, 140, 'that helps you prepare?"', 13)
b.text(40, 178, 'customer', 12, SOFT); b.text(40, 192, '(skeptical)', 11, SOFT)
b.scribble(110, 172, 110, rows=3, gap=10)
b.circle(212, 224, 9, 1.1)          # mic
b.line(212, 233, 212, 240, 1.1, over=0)
# arrow to feedback
b.arrow([(246, 150), (284, 108), (316, 140)], 1.6, INK)
b.text(244, 84, 'tied to the', 12, SOFT, -6); b.text(250, 98, 'moment', 12, SOFT, -6)
# feedback slab
b.slab(320, 96, 200, 176, 16)
b.text(332, 122, 'feedback', 15)
b.circle(488, 126, 17, 1.4); b.text(478, 132, '72', 16)
b.text(334, 160, '"would you use...?"', 13, SOFT)
b.line(334, 156, 452, 152, 1.2, INK, over=2)       # struck through: a leading question
b.text(456, 162, 'leading', 11, SOFT, -4)
b.text(334, 196, 'try next time', 12, SOFT)
b.highlight(332, 206, 172, 15); b.highlight(332, 226, 120, 15)
b.text(334, 218, '"how did you prepare', 14); b.text(334, 238, 'for your last meeting?"', 14)
b.hatch(322, 280, 196, 14, gap=6, ang=1.2, op=0.45)
# instructor, small
b.text(40, 300, 'for instructors', 13, SOFT, -2)
b.box(36, 310, 150, 64, 1.1, over=5, ticks=False)
for i, w in enumerate((110, 70, 40)):
    b.line(48, 328 + i * 15, 48 + w, 328 + i * 15, 4, BLUE, over=0, op=0.55)
b.text(200, 352, 'assign + track', 12, SOFT, -3)
b.save('./assets/work/sondeo.svg',
       'Loose sketch: a practice interview in voice mode, where the learner asks a leading question; an arrow ties that moment to a feedback card with a score of 72, the question struck through, and the highlighted suggestion: how did you prepare for your last meeting? Small inset: instructors assign and track practice.')
