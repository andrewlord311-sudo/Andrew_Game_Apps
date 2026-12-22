// Shared by the subject apps on this site. Adds a way back to the site on the app's home screen, and Melody and Barnaby as hosts.
// In the page:  <script src="/music/mascots.js"></script><script src="/assets/app-shell.js" data-home="/maths/" data-say="Welcome!"></script>
// data-bar="1" adds only the way home, for apps that already have hosts.
(function () {
  const me = document.currentScript.dataset, $ = id => document.getElementById(id);
  const homeLink = () => {
    const a = document.createElement('a');
    a.className = 'mb-home'; a.href = me.home; a.setAttribute('aria-label', 'Back to the Melody and Barnaby site');
    a.innerHTML = `<span class="mb-faces" aria-hidden="true">${MASCOTS.html('melody', '', { bust: true })}${MASCOTS.html('barnaby', '', { bust: true })}</span><span>More games</span>`;
    return a;
  };
  if (me.bar) {
    for (const id of ['screen-home', 'screen-who']) {
      const bar = document.createElement('div'); bar.className = 'mb-bar'; bar.appendChild(homeLink()); $(id).prepend(bar);
    }
    {
      const p = document.createElement('a'); p.href = '/privacy/'; p.className = 'mb-privacy'; p.textContent = 'Privacy';
      $('grownups-link').after(p);
    }
    return;
  }
  document.body.classList.add('mb-app');
  const home = $('screen-home');
  home.querySelector('h1').classList.add('mb-first');
  home.prepend(homeLink());
  const sub = home.querySelector('.subtitle'), hosts = document.createElement('div');
  hosts.className = 'mb-hosts';
  hosts.innerHTML = `<div class="mb-pic" aria-hidden="true">${MASCOTS.html('melody', '', { bust: false })}</div><p class="mb-say"></p><div class="mb-pic" aria-hidden="true">${MASCOTS.html('barnaby', '', { bust: false })}</div>`;
  hosts.querySelector('.mb-say').textContent = me.say;
  sub.replaceWith(hosts);
  const priv = document.createElement('a');
  priv.href = '/privacy/'; priv.className = 'mb-privacy'; priv.textContent = 'Privacy';
  home.appendChild(priv);
  const cheer = document.createElement('div');
  cheer.className = 'mb-cheer'; cheer.setAttribute('aria-hidden', 'true');
  cheer.innerHTML = MASCOTS.html('melody', '', { pose: 'cheer', bust: false }) + MASCOTS.html('barnaby', '', { pose: 'cheer', bust: false });
  document.querySelector('.complete-card').prepend(cheer);
})();
