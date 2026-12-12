// Counts this page load (one number against the page's name, nothing else) so Andrew can see how often each game and page is opened.
// No cookies, no ids, and no IP address is kept (see youtube-stats/game-hits-worker). Also sends ONE rough word for where a
// new visit came from (search, youtube, social, direct or other): never the address of the page it came from.
// Not counted on Andrew's own devices: open any page once with ?nocount=1 (?nocount=0 turns counting back on).
// Not counted when testing locally.
(function () {
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('nocount') === '1') localStorage.setItem('tga_no_count', '1');
    else if (q.get('nocount') === '0') localStorage.removeItem('tga_no_count');
    if (localStorage.getItem('tga_no_count') === '1') return;
    if (['andrewlord311-sudo.github.io', 'melodyandbarnaby.com', 'www.melodyandbarnaby.com'].indexOf(location.hostname) < 0) return;
    // Games and other .html pages: the file name (as always). Folder-style pages: p_ plus the path, e.g. p_home, p_print, p_lessons_jingle_bells.
    var path = location.pathname.replace(/\/index\.html$/, '/'), g;
    if (/\.html$/.test(path)) g = path.split('/').pop().replace(/\.html$/, '');
    else {
      var parts = path.split('/').filter(Boolean);
      if (parts[0] === 'music') parts.shift();
      g = 'p_' + (parts.length ? parts.join('_') : 'home');
    }
    g = g.replace(/[^a-z0-9_]/gi, '_').toLowerCase().slice(0, 38);
    if (g.length < 2) return;
    var v = sessionStorage.getItem('tga_seen') ? '0' : '1';
    sessionStorage.setItem('tga_seen', '1');
    var u = 'https://nuggets-hits.laura-work1306.workers.dev/hit?g=' + g + '&v=' + v;
    if (v === '1') {
      var host = '';
      try { host = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch (e) { /* no referrer */ }
      var s = !host ? 'direct'
        : /(^|\.)(google|bing|duckduckgo|ecosia|yahoo|brave|startpage|qwant|yandex|baidu)\./.test(host + '.') ? 'search'
        : /(^|\.)(youtube\.com|youtu\.be)$/.test(host) ? 'youtube'
        : /(^|\.)(instagram|facebook|tiktok|pinterest|reddit|threads|t\.co|x\.com|twitter|linkedin|whatsapp)(\.|$)/.test(host) ? 'social'
        : host === location.hostname.replace(/^www\./, '') ? 'direct' : 'other';
      u += '&s=' + s;
    }
    if (navigator.sendBeacon) navigator.sendBeacon(u);
    else fetch(u, { method: 'POST', mode: 'no-cors', keepalive: true });
  } catch (e) { /* counting must never break a game */ }
})();
