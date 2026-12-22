// All Aboard: question-making. Runs in Node and in the page.
// Stop 1 has three stages: a dot flag, a numeral flag, then a porthole that opens briefly.
(function (root) {
  var KINDS = { 1: ['dots', 'numeral', 'porthole'] };
  var LAYOUTS = ['dice', 'row'];   // as on a die, or in a row like the boat's seats

  function question(stop, stage, n, layout) { return { kind: KINDS[stop][stage - 1], n: n, layout: layout }; }
  var Q = {
    stages: function (stop) { return KINDS[stop] ? KINDS[stop].length : 0; },
    all: function (stop, stage) {
      var list = [];
      if (!KINDS[stop] || !KINDS[stop][stage - 1]) return list;
      LAYOUTS.forEach(function (l) { for (var n = 1; n <= 5; n++) list.push(question(stop, stage, n, l)); });
      return list;
    },
    // Seeds in a steady step walk through all five numbers before any comes back.
    make: function (stop, stage, seed) {
      if (!KINDS[stop] || !KINDS[stop][stage - 1]) return null;
      var s = Math.abs(seed);
      return question(stop, stage, 1 + s % 5, LAYOUTS[Math.floor(s / 5) % 2]);
    },
    isRight: function (q, answer) { return answer === q.n; }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = Q;
  else root.ALL_ABOARD_QUESTIONS = Q;
})(this);
