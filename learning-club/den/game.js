/* The frame every topic game uses: a menu of four things to do, one full screen per level,
 * ticks, and a reward in the den when the three numbered levels are done. */
(function () {
  const { sfx, state, art: A } = Den;

  Den.gameShell = function (cfg) {
    let ui = null;
    const done = () => (state[cfg.id] = state[cfg.id] || {});

    function screen(body, label) {
      if (ui) ui.stop();
      const sheet = Den.open('gamepanel g-' + cfg.id, body, label);
      const timers = [];
      let dead = false;
      ui = {
        sheet, q: s => sheet.querySelector(s), qa: s => [...sheet.querySelectorAll(s)],
        alive: () => !dead && sheet.isConnected,
        stop() { dead = true; timers.forEach(clearTimeout); },
        later(fn, ms) { timers.push(setTimeout(() => { if (ui_.alive()) fn(); }, ms)); },
        // calls fn(seconds since last frame, seconds since start) until fn returns false or the screen goes
        loop(fn) {
          let last = performance.now(); const t0 = last;
          const step = now => { if (!ui_.alive()) return; const dt = Math.max(0, Math.min(.1, (now - last) / 1000)); last = now; if (fn(dt, (now - t0) / 1000) !== false) requestAnimationFrame(step); };
          requestAnimationFrame(step);
        },
      };
      const ui_ = ui;
      return ui;
    }

    // a level: a picture with big short words above and buttons below
    function level(n, vb, inner, label) {
      const u = screen(`<button type="button" class="round back" aria-label="All the games">◂</button><h2 class="say" aria-live="polite"></h2><p class="sub"></p>
        <svg class="pic" viewBox="${vb}" preserveAspectRatio="xMidYMid meet">${A.defs}${inner}</svg><div class="row"></div>`, label || cfg.name);
      u.n = n; u.svg = u.q('.pic');
      u.q('.back').onclick = () => { sfx.pop(); menu(); };
      u.words = (a, b = '') => { u.q('.say').textContent = a; u.q('.sub').textContent = b; };
      u.row = html => { u.q('.row').innerHTML = html; };
      u.at = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(u.svg.getScreenCTM().inverse());
      u.button = (text, fn, cls = '') => {
        const b = Den.el('button', { type: 'button', class: 'btn ' + cls }, text);
        b.onclick = () => fn(b); u.q('.row').appendChild(b); return b;
      };
      // press and drag on an element (or the whole picture): down(p), move(p), up(p, moved)
      u.drag = (node, h) => {
        node.addEventListener('pointerdown', e => {
          e.preventDefault();
          const p0 = u.at(e); let moved = false;
          if (h.down && h.down(p0, e) === false) return;
          const move = ev => { const p = u.at(ev); if (Math.hypot(p.x - p0.x, p.y - p0.y) > 12) moved = true; if (u.alive() && h.move) h.move(p); };
          const up = ev => {
            removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
            if (u.alive() && h.up) h.up(u.at(ev), moved);
          };
          addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
        });
      };
      // let a drawn piece be dragged; at(p) on the piece says where it is now
      u.piece = (node, x, y, h) => {
        let at = { x, y }, grab;
        const set = (px, py) => { at = { x: px, y: py }; node.setAttribute('transform', `translate(${px} ${py})`); };
        set(x, y);
        u.drag(node, {
          down: p => { if (h.can && !h.can()) return false; grab = { x: p.x - at.x, y: p.y - at.y }; node.parentNode.appendChild(node); sfx.tick(); if (h.down) h.down(); },
          move: p => set(p.x - grab.x, p.y - grab.y),
          up: (p, moved) => h.up(at, moved),
        });
        return { set, get: () => at };
      };
      // the level has been won
      u.win = (words, sub) => {
        if (u.won) return; u.won = true;
        done()[n] = 1; Den.save(); sfx.tada();
        u.words(words, sub);
        u.row('');
        const all = [1, 2, 3].every(i => done()[i]);
        if (all && !state.found[cfg.id]) u.button('Hang it up! ➜', () => { sfx.pop(); reward(); }, 'glow');
        else if (n < 3) u.button('Next ➜', () => { sfx.pop(); cfg.levels[n].run(); }, 'glow');
        else u.button('More games ➜', () => { sfx.pop(); menu(); }, 'glow');
      };
      return u;
    }

    function reward() {
      state.found[cfg.id] = true; Den.save();
      const r = cfg.reward;
      const u = screen(`<h2 class="say">${r.title}</h2><p class="sub">${r.sub}</p>
        <svg class="loot" viewBox="${r.vb}" aria-hidden="true">${A.defs}${r.art()}</svg>
        <p class="sub2">It is in the den now. Look on the yellow board!</p><div class="row"><button type="button" class="btn glow home">Back to the den</button></div>`, r.title);
      sfx.tada();
      u.q('.home').onclick = () => { sfx.pop(); u.stop(); Den.close(); };
    }

    function menu() {
      const d = done(), t = Den.topics.find(t => t.id === cfg.id);
      const u = screen(`<h2 class="say">${t.q}</h2>
        <div class="menu">${cfg.levels.map((l, i) => `<button type="button" class="pick" data-n="${i}">${l.icon()}<b>${l.name}</b>${d[i + 1] ? '<i aria-label="done">✓</i>' : ''}</button>`).join('')}</div>
        <p class="sub">${t.pdfPage ? `<a class="btn alt" href="first-four-sessions.pdf#page=${t.pdfPage}" target="_blank" rel="noopener">Do it for real: print</a>` : `Try it for real: ${t.tryIt}`}</p>`, t.name);
      u.q('.menu').addEventListener('click', e => { const b = e.target.closest('.pick'); if (!b) return; sfx.pop(); cfg.levels[+b.dataset.n].run(); });
    }

    const game = { open: menu, level, menu };
    Den.games[cfg.id] = game;
    return game;
  };

  // a small picture for a menu button
  Den.icon = (vb, inner) => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
})();
