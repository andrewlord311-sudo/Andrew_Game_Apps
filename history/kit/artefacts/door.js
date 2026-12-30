/* The way in to a door's artefact room. It shows on the first screen of the story only, so a tap can't lose a child's place. */
(function () {
  var door = document.querySelector('.ar-door'); if (!door) return;
  function check() { var first = document.querySelector('.hd-steps li'); door.hidden = !!first && !first.classList.contains('now'); }
  new MutationObserver(check).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] }); check();
})();
