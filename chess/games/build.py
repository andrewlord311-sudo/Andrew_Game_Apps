# Writes the game pages and the hub. Edit the levels here, then: python3 chess/games/build.py
import json, pathlib
here = pathlib.Path(__file__).parent

def page(title, desc, body, prefix='../'):
    # A Menu button in the top corner of every screen except the menu itself.
    if not title.startswith('Chess for children'):
        nav = '<a class="nav left" href="/chess/">🏠 Menu</a>\n'
        if '>The ladder</a>' in body:
            nav += '<a class="nav right" href="/chess/ladder/">🪜 Ladder</a>\n'
        body = nav + body.replace('<h1>', '<h1 class="between">', 1)
    return f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="robots" content="noindex">
<meta name="description" content="{desc}">
<meta name="apple-mobile-web-app-capable" content="yes">
<link rel="stylesheet" href="{prefix}kit/chess.css">
</head>
<body>
{body}
</body>
</html>
'''

def game(title, scripts, call):
    tags = ''.join(f'<script src="../kit/{s}.js"></script>\n' for s in scripts)
    return f'''<h1>{title}</h1>
<div id="say" role="status" aria-live="polite"></div>
<div id="info"></div>
<div id="board" aria-label="Chess board"></div>
<div class="bar">
  <button class="btn go" id="next" hidden>Next</button>
  <button class="btn" id="again">Start again</button>
  <button class="btn" id="show">Show me</button>
  <button class="btn" id="sound" aria-pressed="true">Sound on</button>
</div>
<p><a href="/chess/">All the pieces</a> · <a href="/privacy/">Privacy</a></p>
{tags}<script>
{call}
</script>'''

def lv(say, hints, *rows):
    assert len(rows) == 8 and all(len(r) == 8 for r in rows), say
    return {'say': say, 'hints': hints, 'map': list(rows)}

e = '........'
APPLE_GAMES = [
 ('rook-apples', 'Rook Apples', 'R', 'rookApples', 'A rook goes straight: up, down or sideways. Here is where it can go.', 'You know how the rook moves!', None, [
  lv('This is a rook. It moves in straight lines. Tap a blue dot to reach the apple!', True, e,e,e,e,e,'.X....A.',e,e),
  lv('Rooks go up and down too. Get both apples.', True, '..A.....',e,e,e,e,e,'..X...A.',e),
  lv('A rook cannot turn a corner in one go. Take two moves.', True, e,'......A.',e,e,e,e,'.X......',e),
  lv('Rocks are in the way. A rook cannot jump!', True, e,e,e,'.X..#.A.',e,e,e,e),
  lv('One apple at a time. Which one first?', True, 'A......A',e,e,e,e,e,e,'X.......'),
  lv('Now try without the dots. Press Show me if you need them.', False, e,'.A...A..',e,e,e,e,'.X...A..',e),
  lv('Find a way round the rocks.', False, e,'....#.A.','....#...','....#...','.X..#...',e,'..A.....',e),
  lv('The big one! Five apples.', False, 'A....#.A',e,'...A....','.#......','......#.','...A...A',e,'X.#.....'),
 ]),
 ('bishop-apples', 'Bishop Apples', 'B', 'bishopApples', 'A bishop goes slantwise, corner to corner. Here is where it can go.', 'You know how the bishop moves!', None, [
  lv('This is a bishop. It moves slantwise, along the diagonals.', True, e,e,'.....A..',e,e,'..X.....',e,e),
  lv('Get both apples. Watch the colour you stay on!', True, e,'..A.....',e,e,e,'......A.',e,'..X.....'),
  lv('Two moves this time. Zig, then zag.', True, e,e,e,e,e,e,e,'..X...A.'),
  lv('A bishop cannot jump over rocks.', True, '.......A',e,e,e,'...#....',e,e,'X.......'),
  lv('Two bishops! Each one stays on its own colour. Tap a bishop to choose it.', True, e,'..A..A..',e,e,e,e,e,'..X..X..'),
  lv('Now try without the dots.', False, '.A......',e,'.......A',e,e,e,e,'..X.....'),
  lv('Find a way round the rocks.', False, e,'......A.','.....#..',e,'...#....','..A.....',e,'X.......'),
  lv('The big one! Both bishops, four apples.', False, '.A....A.',e,e,'...A....','....A...',e,e,'..X..X..'),
 ]),
 ('queen-apples', 'Queen Apples', 'Q', 'queenApples', 'A queen goes straight or slantwise, but always in one line.', 'You know how the queen moves!', None, [
  lv('This is the queen. She moves like a rook and a bishop together!', True, e,e,e,'......A.',e,e,'...X....',e),
  lv('Straight or slantwise: get all three.', True, '...A....',e,e,'A.......',e,e,e,'...X...A'),
  lv('Can you do it in two moves?', True, e,'....A...',e,e,e,e,e,'X.......'),
  lv('Even a queen cannot jump.', True, e,e,e,'X..#..A.',e,e,e,e),
  lv('Which apple first?', True, 'A......A',e,e,e,e,e,e,'A..X....'),
  lv('Now try without the dots.', False, e,'.A......','.....A..',e,e,'..A.....',e,'....X...'),
  lv('Rocks everywhere. Find the way.', False, 'A...#...','..#.....',e,'.....#.A',e,'.#......','....#...','X.....A.'),
  lv('The big one! Six apples.', False, 'A..A...A',e,e,e,'A......A',e,e,'...X...A'),
 ]),
 ('king-crossing', 'King Crossing', 'K', 'kingCrossing', 'A king takes one step at a time, in any direction.', 'You can keep your king safe!', None, [
  lv('This is the king. He moves one step, any way.', True, e,e,e,e,'...A....',e,'...X....',e),
  lv('Step by step, get both apples.', True, e,e,e,e,'.A...A..',e,e,'...X....'),
  lv('A black rook is watching! Never step on a red square. Go round.', True, '...A....',e,e,'..#..r..',e,e,e,'...X....'),
  lv('The bishop watches slantwise. Get the apple safely.', True, e,'A.......',e,e,'....b...',e,e,'X.......'),
  lv('A guard with nobody protecting it can be taken!', True, e,e,e,e,'....A...','...r....',e,'..X.....'),
  lv('Now find the safe path without the dots.', False, '....A...',e,'..r..#..',e,e,e,e,'....X...'),
  lv('Two guards. Think before you step.', False, '.......A',e,'.....#..',e,'.b......',e,'...#.r..','X.......'),
  lv('The big crossing! Three apples.', False, '..A..A..',e,e,'..#.b...',e,e,e,'X..A....'),
 ]),
 ('knight-hop', 'Knight Puddle Hop', 'N', 'knightHop', 'A knight jumps in an L: two squares one way, then one to the side.', 'You know how the knight hops!', 'puddle', [
  lv('This is a knight. It hops in an L shape: two, then one.', True, e,e,e,e,'....A...',e,'...X....',e),
  lv('Hop, hop! Two hops to the apple.', True, e,e,e,'.....A..',e,e,e,'.X......'),
  lv('Puddles all round! A knight can jump right over them.', True, e,e,e,'...A....','..###...','..#X#...','..###...',e),
  lv('Get both apples.', True, e,e,'.A...A..',e,e,e,'...X....',e),
  lv('Do not land in a puddle.', True, e,e,'..A.....','...#....','.#......','..#.....',e,'......X.'),
  lv('Now try without the dots. Count: two, then one.', False, e,e,e,'..A.A...',e,e,e,'...X....'),
  lv('Through the puddles.', False, '...A....',e,'..###...','....#...','..#.....',e,'...#....','.X......'),
  lv('The big one! Four apples.', False, e,'..A..A..','...##...','..#..#..','..#..#..','...##...','..A..A..','X.......'),
 ]),
]

for slug, title, piece, key, wrong, win, block, levels in APPLE_GAMES:
    if slug == 'bishop-apples': continue   # has its own gentler game, below
    cfg = {'piece': piece, 'key': key, 'wrong': wrong, 'win': win, 'block': block, 'levels': levels}
    (here/slug/'index.html').write_text(page(f'{title}: a first chess game', 'A first chess game for ages 5 to 8.',
        game(title, ['common', 'apples'], f'appleGame({json.dumps(cfg, ensure_ascii=False)});')))

body = game('Bishop Apples', ['common', 'bishop'], 'bishopGame();')
body = body.replace('<div id="board"', '<p><label>Level <select id="level" class="btn"></select></label></p>\n<div id="board" class="mini"')
(here/'bishop-apples'/'index.html').write_text(page('Bishop Apples: learn to move diagonally', 'A first chess game for ages 5 to 8.', body))

(here/'pawn-race'/'index.html').write_text(page('Pawn Race: a first chess game', 'A first chess game for ages 5 to 8.',
    game('Pawn Race', ['common', 'pawns'], 'pawnGame();')))

MORE = [('find-the-square','Find the Square','find','K'), ('free-snack','Free Snack','snack','N'), ('keep-it-safe','Keep It Safe','safe','B'),
        ('give-check','Give Check','check','R'), ('save-the-king','Save the King','save','K'), ('checkmate','Checkmate!','mate','Q'),
        ('two-rooks','The Rook Ladder','rooks','R'), ('queen-and-king','Queen and King','queen','Q'),
        ('special-moves','Special Moves','special','P'), ('whole-game','The Whole Game','full','N')]
for slug, title, kind, _ in MORE:
    (here/slug).mkdir(exist_ok=True)
    scripts = ['common', 'rules'] + (['puzzles'] if kind in ('snack','safe','check','save','mate') else []) + ['play']
    body = game(title, scripts, f"playGame('{kind}');")
    if kind == 'full':
        body = body.replace('<div id="board"', '<p><label>Opponent <select id="level" class="btn"></select></label></p>\n<div id="board"')
        body = body.replace('<script src="../kit/play.js">', '<script src="../kit/engine.js"></script>\n<script src="../kit/play.js">')
    (here/slug/'index.html').write_text(page(f'{title}: a first chess game', 'A chess game for ages 5 to 8.', body))

arts = []
def cards(items):
    out = ''
    for slug, title, piece in items:
        arts.append(piece)
        out += f'<a class="card" href="games/{slug}/"><span data-art="{piece}"></span><br>{title}</a>\n'
    return f'<div class="cards">\n{out}</div>'
first = cards([(g[0], g[1], g[2]) for g in APPLE_GAMES] + [('pawn-race', 'Pawn Race', 'P')])
more = cards([(m[0], m[1], m[3]) for m in MORE])
(here.parent/'index.html').write_text(page('Chess for children: first games', 'Sixteen first chess games for ages 5 to 8.',
    f"""<h1>Meet the pieces</h1>
{first}
<h2>Now play chess</h2>
{more}
<p><a href="/privacy/">Privacy</a></p>
<script src="games/kit/common.js"></script>
<script>document.querySelectorAll('[data-art]').forEach(e => e.innerHTML = pieceSvg(e.dataset.art));</script>""", 'games/'))

# ---- the small-board ladder ----
def rows(text): return text.split('/')
def L(say, board, depth=1, slip=.6, first=None):
    d = {'say': say, 'rows': rows(board), 'depth': depth, 'slip': slip}
    if first: d['first'] = first
    return d
def strengths(board, say, first=None, deep=3, clever_say=None):
    return [L(say, board, 1, .7, first), L('Black is thinking harder now.', board, 2, .25, first),
            L(clever_say or 'The clever one. Look before you move!', board, deep, 0, first)]

solo = json.loads((here/'kit'/'last_piece.json').read_text())
LADDER = [
 ('hexapawn', 'Hexapawn', '3×3', 'P', 'Three pawns each.', 'race',
   strengths('ppp/.../PPP', 'Get a pawn to the far side, or leave Black with no move. Black starts.', 'b', 20,
             'The clever one. You can still beat it every time!')),
 ('octopawn', 'Four Pawns', '4×4', 'P', 'Four pawns each.', 'race',
   strengths('pppp/..../..../PPPP', 'Four against four. Pawns take slantwise.', None, 20)),
 ('last-piece', 'Last Piece Standing', '4×4', 'N', 'A puzzle: take until one is left.', 'solo',
   [{'say': 'Every move must take a piece. Leave just one!' if i == 0 else 'Think which to take first. Leave just one.', 'rows': r, 'depth': 1, 'slip': 0} for i, r in enumerate(solo)]),
 ('first-capture', 'First Capture Wins', '5×5', 'R', 'No pawns, no kings. Take first!', 'first',
   [L('Your rooks against two bishops. The first to take a piece wins.', '.b.b./...../...../...../R...R', 1, .6),
    L('Your queen against a rook and a bishop. Stay safe!', 'r...b/...../...../...../..Q..', 2, .35),
    L('Your rook and bishop against two knights.', '.n.n./...../...../...../R...B', 2, .15),
    L('Your two knights against a rook and a bishop. Tricky!', 'r...b/...../...../...../.N.N.', 3, .1)]),
 ('piece-v-pawns', 'One Piece against Pawns', '5×5', 'B', 'Rook, bishop, knight, queen.', 'pawns',
   [L('Rook against pawns. Take them all before one gets to your end!', '...../..ppp/...../...../...R.', 1, .5),
    L('Bishop against two pawns.', '...../p.p../...../...../...B.', 2, .3),
    L('Knight against two pawns. Hop to stop them.', '...../pp.../...../...../....N', 2, .3),
    L('Queen against five pawns. Take them safely, one by one.', '...../ppppp/...../...../....Q', 2, .1)]),
 ('capture-the-flag', 'Capture the Flag', '5×5', 'P', 'A pawn battle.', 'race',
   [L('Get a pawn to the far side first. You have one more than Black.', '...../.p.p./...../...../.PPP.', 1, .6),
    L('Four against three.', '...../.ppp./...../...../.PPPP', 2, .3),
    L('Five against four.', '...../pp.pp/...../...../PPPPP', 3, .15),
    L('Four each, and Black is clever.', '...../.pppp/...../...../PPP.P', 5, 0)]),
 ('first-kings', 'First Kings', '5×6', 'K', 'Kings join in: checkmate wins.', 'king',
   [L('Kings and pawns. A pawn that gets across becomes a queen. Checkmate wins!', '..k../.ppp./...../...../.PPP./..K..', 2, .5),
    L('Now with a rook each.', 'r.k../.ppp./...../...../.PPP./..K.R', 2, .35),
    L('A rook and a knight each.', 'rnk../ppp../...../...../..PPP/..KNR', 2, .25),
    L('A full small army!', 'rnkbr/ppppp/...../...../PPPPP/RNKBR', 3, .1)]),
 ('six-by-six', 'Almost Chess', '6×6', 'Q', 'Everything except bishops.', 'king',
   [L('Nearly the whole game. There are no bishops yet.', 'rnqknr/pppppp/....../....../PPPPPP/RNQKNR', 1, .5),
    L('Black is more careful now.', 'rnqknr/pppppp/....../....../PPPPPP/RNQKNR', 2, .2),
    L('The clever one.', 'rnqknr/pppppp/....../....../PPPPPP/RNQKNR', 3, 0)]),
]
rungs = []
for slug, title, size, piece, about, mode, levels in LADDER:
    for lv_ in levels:
        assert len({len(r) for r in lv_['rows']}) == 1, (slug, lv_)
    (here/slug).mkdir(exist_ok=True)
    body = game(title, ['common', 'mini', 'ladder'], f"ladderGame({json.dumps({'id': slug, 'mode': mode, 'levels': levels}, ensure_ascii=False)});")
    body = body.replace('<div id="board"', '<div id="board" class="mini"').replace('<a href="/chess/">All the pieces</a>', '<a href="../../ladder/index.html">The ladder</a>')
    (here/slug/'index.html').write_text(page(f'{title}: {size} chess for children', 'A small-board chess game for ages 5 to 8.', body))
    rungs.append({'id': slug, 'title': title, 'size': size, 'piece': piece, 'about': about, 'href': f'../games/{slug}/index.html'})

(here.parent/'ladder').mkdir(exist_ok=True)
(here.parent/'ladder'/'index.html').write_text(page('The chess ladder: small boards first', 'Small-board chess games for children, one rung at a time.',
    f"""<h1>The chess ladder</h1>
<p>Start at the top. Win two levels to open the next rung.</p>
<div class="rungs" id="rungs"></div>
<div class="bar"><button class="btn" id="unlock"></button></div>
<p><a href="/chess/">All the games</a> · <a href="/privacy/">Privacy</a></p>
<script src="../games/kit/common.js"></script>
<script src="../games/kit/ladder.js"></script>
<script>const Mini = null; ladderMap({json.dumps(rungs, ensure_ascii=False)});</script>""", '../games/').replace('<script src="../games/kit/ladder.js"></script>', '<script>var Mini = null;</script>\n<script src="../games/kit/ladder.js"></script>').replace('const Mini = null; ', ''))

hub = here.parent/'index.html'
hub.write_text(hub.read_text().replace('<h1>Meet the pieces</h1>', '<p><a class="btn go" href="ladder/index.html" style="display:inline-block;text-decoration:none;font-size:19px;color:#fff">Start here: the chess ladder</a></p>\n<h1>Meet the pieces</h1>'))
