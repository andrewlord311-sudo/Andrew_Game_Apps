/* Tenpenny Harbour voice (load after sound.js). Clips are maths/kit/voice/<id>.mp3.
   HARBOUR.say(id or [ids]), HARBOUR.sayNumber(0..110), HARBOUR.hush().
   say returns a promise that resolves when speech ends. A missing clip is silent. */
(function (root) {
  var H = root.HARBOUR = root.HARBOUR || {};
  var ONES = ('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen ' +
    'fifteen sixteen seventeen eighteen nineteen').split(' ');
  var TENS = [, , 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  H.numberIds = function (n) {
    if (!(n >= 0 && n <= 110 && n === Math.floor(n))) return [];
    if (n === 100) return ['hundred'];
    if (n > 100) return ['hundred-and'].concat(H.numberIds(n - 100));
    if (n < 20) return [ONES[n]];
    return n % 10 ? [TENS[n / 10 | 0], ONES[n % 10]] : [TENS[n / 10]];
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = { numberIds: H.numberIds };
  if (typeof document === 'undefined') return;

  // "What to do" lines, for Watch me and Your turn. To add one: put the clip in voice/ and
  // name it here as '<slug>:<task>': '<clip>'. One clip can serve many tasks. Nothing else changes.
  H.howClips = {};

  var base = new URL('voice/', document.currentScript.src).href;
  var clips = {}, playing = [], turn = 0;

  // Decode and measure the silence at each end, so joined words run together.
  function load(id) {
    var ac = H.audio();
    return clips[id] || (clips[id] = fetch(base + id + '.mp3')
      .then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); })
      .then(function (data) { return new Promise(function (ok, no) { ac.decodeAudioData(data, ok, no); }); })
      .then(function (buf) {
        var d = buf.getChannelData(0), a = 0, b = d.length - 1;
        while (a < b && Math.abs(d[a]) < 0.012) a++;
        while (b > a && Math.abs(d[b]) < 0.012) b--;
        var from = Math.max(0, a / buf.sampleRate - 0.01), to = Math.min(buf.duration, b / buf.sampleRate + 0.02);
        return { buf: buf, from: from, len: to - from };
      })
      .catch(function () { return null; }));
  }

  H.hush = function () {
    turn++;
    playing.forEach(function (s) { try { s.stop(); } catch (e) {} });
    playing = [];
  };

  H.say = function (ids) {
    H.hush();
    var ac = H.audio(), mine = turn;
    if (!ac || H.muted()) return Promise.resolve();
    return Promise.all([].concat(ids || []).map(load)).then(function (list) {
      if (mine !== turn || H.muted()) return;
      var at = ac.currentTime + 0.03;
      list.forEach(function (c) {
        if (!c) return;
        var s = ac.createBufferSource();
        s.buffer = c.buf; s.connect(H.audioOut()); s.start(at, c.from, c.len);
        at += c.len; playing.push(s);
      });
      return new Promise(function (ok) { setTimeout(ok, Math.max(0, (at - ac.currentTime) * 1000)); });
    });
  };
  H.sayNumber = function (n) { return H.say(H.numberIds(n)); };
})(typeof window !== 'undefined' ? window : globalThis);
