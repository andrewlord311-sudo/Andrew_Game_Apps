#!/usr/bin/env python3
"""Writes history/grown-ups/index.html from kit/places.js and the table below."""
import re, pathlib, html
ROOT = pathlib.Path(__file__).resolve().parents[4] / 'history'
src = (ROOT / 'kit/places.js').read_text()
P = re.findall(r"slug: '([^']+)',\s*(?:year: (\d+),\s*when: '([^']+)',\s*)?name: '([^']+)',\s*about: '([^']+)'", src)
LM, EV, PE, LO, SK = 'Changes within living memory', 'Events beyond living memory', 'Lives of significant people', 'Local history', 'Thinking like a historian'
T = { # group, what it teaches, away from the screen
 'time-words': (SK, 'Before and after, long ago, living memory, a century.', 'Put five family photos in order, oldest first. How can you tell?'),
 'clue-lab': (SK, 'What a clue can and can’t tell us, and why two people may tell a story differently.', 'Each draw what happened at breakfast, without peeking. What is different?'),
 'toys': (LM, 'How toys worked, and what is the same about play.', 'Ask an older relative what they played with. Can they teach you one game?'),
 'homes': (LM, 'How much work a washday was, and what machines changed.', 'Wash one sock by hand and wring it out. How long until it is dry?'),
 'school': (LM, 'Same and different: a school day in the 1950s and now.', 'Ask three grown-ups of different ages about their school dinners.'),
 'travel': (LM, 'Steam trains, buses with conductors and quieter roads.', 'Count cars, bikes and buses for five minutes. How might it have looked in 1960?'),
 'phones': (LM, 'How news travelled, and how a whole street shared one television in 1953.', 'Write a real letter or card, and guess the day it will arrive.'),
 'fire': (EV, 'How a small cause had a huge effect, and why London was rebuilt in brick.', 'Look at the houses near you. What are they made of? Talk about what to do if there is a fire: get out, stay out, call 999.'),
 'flight': (EV, 'Trying, failing and trying again.', 'Fold two different paper planes. Change one thing at a time and measure.'),
 'gunpowder': (EV, 'Why we have Bonfire Night, told fairly.', 'What does your family remember every year? Why?'),
 'remembrance': (EV, 'How the First World War ended and how people remember.', 'Find a war memorial together. Read one name aloud.'),
 'titanic': (EV, 'What went wrong, and how ships were made safer.', 'Float an ice cube in a glass. How much is hidden under the water?'),
 'queens': (PE, 'Two reigns compared: Elizabeth I and Victoria.', 'Look at a coin or stamp. Who is on it? What do they want you to think?'),
 'explorers': (PE, 'Columbus and Armstrong compared, including the people already living where Columbus landed.', 'Look for the Moon tonight. Three days is about how long it took to get there.'),
 'words': (PE, 'How printing, then the web, spread ideas.', 'Print with half a potato and paint. Remember: letters come out backwards!'),
 'painters': (PE, 'Pictures as evidence of everyday life.', 'Draw your street with everything people are doing today. Date it and keep it.'),
 'fairness': (PE, 'How Emily Davison, Rosa Parks and many others campaigned to change unfair rules.', 'Is there a rule you think is unfair? Who could you talk to about it?'),
 'nurses': (PE, 'Two people who cared for soldiers: Florence Nightingale and Mary Seacole.', 'Wash your hands with soap for twenty seconds. Why does it matter?'),
 'cavell': (PE, 'Courage, and caring for everyone.', 'Who helps people near you, whoever they are? Make them a thank-you card.'),
 'roman-town': (LO, 'How layers in the ground tell a story, and why Boudica was angry.', 'Dig a small hole in a pot of earth and look at the layers.'),
 'castle': (LO, 'Who the Normans were, and how a building is a clue.', 'Find the oldest building near you. What has been changed or mended?'),
 'my-street': (LO, 'Finding history anywhere: dates, post boxes, chimneys, names.', 'Take the detective walk! Look up: old clues are often above the shop signs.'),
}
e = html.escape
def rows(g): return '\n'.join(f'<article id="{s}"><h3><a href="../places/{s}/">{e(n)}</a>{f" <span>{w}</span>" if w else ""}</h3><p class="ab">{e(a)}</p><p><b>What it teaches:</b> {e(T[s][1])}</p><p><b>Away from the screen:</b> {e(T[s][2])}</p></article>' for s, y, w, n, a in P if T[s][0] == g)
missing = [p[0] for p in P if p[0] not in T]; assert not missing and len(P) == len(T), (missing, len(P), len(T))
(ROOT / 'grown-ups/index.html').write_text(f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>For grown-ups | History Detectives</title>
<link rel="icon" href="data:,">
<style>
@font-face {{ font-family: 'Fredoka One'; src: url(/music/fonts/fredoka-one.woff2) format('woff2'); font-display: swap; }}
@font-face {{ font-family: 'Quicksand'; font-weight: 500 700; src: url(/music/fonts/quicksand.woff2) format('woff2'); font-display: swap; }}
body {{ margin: 0; background: #fffdf6; color: #2b2250; font: 500 18px/1.55 'Quicksand', 'Trebuchet MS', sans-serif; }} main {{ max-width: 900px; margin: 0 auto; padding: 24px 20px 80px; }}
h1, h2 {{ font-family: 'Fredoka One', 'Trebuchet MS', sans-serif; font-weight: 400; line-height: 1.15; }} h1 {{ font-size: 40px; margin: 18px 0 8px; }} h2 {{ font-size: 28px; margin: 44px 0 10px; }} h3 {{ margin: 0; font-size: 21px; }} h3 span {{ background: #e8392c; color: #fff; border-radius: 8px; padding: 1px 10px; font-size: 16px; white-space: nowrap; }}
a {{ color: #1f5fbf; }} .btn {{ display: inline-block; padding: 12px 22px; border: 4px solid #2b2b2b; border-radius: 26px; background: #ffe27a; color: #2b2250; font-weight: 700; text-decoration: none; }}
.grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 400px), 1fr)); gap: 16px; }} article {{ border: 3px solid #2b2b2b; border-radius: 16px; background: #fff; padding: 14px 18px; }} article p {{ margin: 8px 0 0; }} .ab {{ font-weight: 700; color: #5d5680; margin-top: 2px; }}
table {{ border-collapse: collapse; width: 100%; }} td, th {{ text-align: left; vertical-align: top; border-bottom: 2px solid #e6dfcd; padding: 9px 8px; }}
</style>
</head>
<body><main>
<a class="btn" href="../detectives/">Back to the Big Timeline</a>
<h1>History Detectives: for grown-ups</h1>
<p>Maya and Theo have a magic crayon that draws doors into the past. Behind each door a child aged about 5 to 7 finds out what happened by doing it, asks how we know, and puts a picture in its place on one Big Timeline.</p>
<p><b>Five good minutes:</b> choose a door together, let your child do the touching, and ask “What do you think will happen?” before each big moment. One door is plenty for a day.</p>
<h2>How it fits what schools teach</h2>
<p>It supports the current Key Stage 1 history curriculum in England (Years 1 and 2). Schools choose their own people and events, so your child may meet different ones. It is not approved or endorsed by anybody. A draft new curriculum is out for consultation until February 2027 and would start in September 2028.</p>
<table><tr><th>The curriculum asks for</th><th>Where it is</th></tr>
<tr><td>Words about the passing of time, and a timeline</td><td>Every place, and the lab <a href="#time-words">What came first?</a></td></tr>
<tr><td>Same and different ways of life</td><td>All the living memory places, and the pairs of people</td></tr>
<tr><td>Asking questions, using sources, how we find out</td><td>The clue table in every place, and <a href="#clue-lab">The clue lab</a></td></tr>
<tr><td>Different ways the past is shown</td><td>The clue lab, Jump into a painting, Two queens and others</td></tr>
<tr><td>Changes within living memory</td><td>Five places, 1953 to 1965</td></tr>
<tr><td>Events beyond living memory</td><td>Five places, 1605 to 1918</td></tr>
<tr><td>Significant people, some compared</td><td>Seven places</td></tr>
<tr><td>Local history</td><td>Colchester as an example, and <a href="#my-street">Detective on your street</a> for anywhere</td></tr></table>
''' + ''.join(f'<h2>{g}</h2>\n<div class="grid">\n{rows(g)}\n</div>\n' for g in (SK, LM, EV, PE, LO)) + '''
<h2>Harder subjects</h2>
<p>Some places touch on war, unfairness, cruelty and death: Remembrance, Titanic, Edith Cavell, The town that burned, Columbus and That’s not fair! We tell the truth in one or two plain, gentle sentences and never show anyone hurt. You may like to play these together.</p>
<h2>Good to know</h2>
<ul><li><b>The voice</b> is your device’s own for now. Recorded voices are planned. The speaker button at the top turns all sound off, and the words are always on screen.</li>
<li><b>Stuck?</b> Wait a few seconds and a hand shows the next move.</li>
<li><b>Nothing to sign up for.</b> Which doors are finished is remembered on this device only.</li>
<li><b>The timeline isn’t to scale.</b> The posts, one for every hundred years, show how long ago things really were.</li></ul>
</main></body></html>
''')
print('grown-ups page:', len(P), 'places')
