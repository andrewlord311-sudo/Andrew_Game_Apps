// Demo questions: how many Bobs? Runs in Node and in the page.
(function (root) {
  var LIMITS = [[1, 5], [6, 10]];
  function one(n, low, high) {
    var c = [n - 1, n, n + 1];
    if (n === low) c = [n, n + 1, n + 2];
    if (n === high) c = [n - 2, n - 1, n];
    return { n: n, choices: c };
  }
  var Q = {
    stages: function () { return LIMITS.length; },
    all: function (stop, stage) {
      var l = LIMITS[stage - 1], list = [];
      for (var n = l[0]; n <= l[1]; n++) list.push(one(n, l[0], l[1]));
      // Each stage has only five numbers; a mirrored order gives the sixth question.
      return list.concat(list.map(function (q) { return { n: q.n, choices: q.choices.slice().reverse() }; }));
    },
    make: function (stop, stage, seed) {
      var l = LIMITS[stage - 1];
      return one(l[0] + (Math.abs(seed) % (l[1] - l[0] + 1)), l[0], l[1]);
    },
    isRight: function (q, a) { return a === q.n; }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = Q;
  else root.DEMO_QUESTIONS = Q;
})(this);
