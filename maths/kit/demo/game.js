// Demo game: proves the runner. Choose a number, then ring the bell.
(function () {
  function bobs(n) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<span class="bob">' + (HARBOUR.bob ? HARBOUR.bob() : '&#9679;') + '<b></b></span>';
    return '<div class="bobs">' + s + '</div>';
  }
  function scene(n, words) {
    return { noise: 'bob', draw: function (el) { el.innerHTML = '<div>' + bobs(n) + '<h2>' + words + '</h2></div>'; } };
  }
  HARBOUR.play({
    mount: document.getElementById('game'),
    questions: DEMO_QUESTIONS,
    game: {
      id: 'demo', title: 'Count the Bobs', who: 'dollop', nextUrl: '/maths/harbour/',
      story: [scene(1, 'A Bob.'), scene(3, 'More Bobs!'), scene(5, 'How many?')],
      prompt: function () { return 'how-many'; },
      show: function (el, q, ctx) {
        var chosen = null, mended = null;
        el.innerHTML = '<h2>How many?</h2>' + bobs(q.n) + '<p class="why" aria-live="polite"></p><div class="choices"></div>';
        var row = el.querySelector('.choices'), why = el.querySelector('.why');
        var buttons = q.choices.map(function (n) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'hb-btn num'; b.textContent = n; b.dataset.n = n;
          b.setAttribute('aria-pressed', 'false');
          b.addEventListener('click', function () {
            if (mended) { if (n === chosen) { chosen = null; mark(); why.textContent = ''; var done = mended; mended = null; done(); } return; }
            chosen = n; mark(); HARBOUR.tick(); HARBOUR.sayNumber(n); ctx.changed();
          });
          row.append(b); return b;
        });
        function mark() { buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.n === chosen)); }); }
        function find(n) { return buttons.filter(function (b) { return +b.dataset.n === n; })[0]; }
        function numberBobs() { [].forEach.call(el.querySelectorAll('.bob b'), function (b, i) { b.textContent = i + 1; }); }
        return {
          answer: function () { return chosen; },
          right: function () { why.textContent = 'Yes! ' + q.n + '.'; numberBobs(); },
          slip: function (a) { why.textContent = 'Count them: that is not ' + a + '. Tap ' + a + ' to put it back.'; numberBobs(); },
          mend: function () { return new Promise(function (ok) { mended = ok; }); },
          help: function () { numberBobs(); },
          reveal: function () { chosen = q.n; mark(); numberBobs(); why.textContent = 'It was ' + q.n + '.'; },
          ghost: function () { return [find(q.choices[0]), document.querySelector('.hb-bell')]; },
          key: function (e) { var b = find(+(e.key === '0' ? 10 : e.key)); if (b) b.click(); },
          test: {
            right: function () { find(q.n).click(); },
            wrong: function () { find(q.choices.filter(function (n) { return n !== q.n; })[0]).click(); },
            mend: function () { find(chosen).click(); }
          }
        };
      }
    }
  });
})();
