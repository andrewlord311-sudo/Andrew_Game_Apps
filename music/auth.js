/*
 * Pupil login and tracking: REMOVED 12 Dec 2026.
 *
 * The site no longer stores or reads any pupil names, PINs or answers, and no longer contacts Firebase.
 * This stub stays only so the game pages that call Tracking.logAnswer(...) keep working without edits.
 * It also clears anything an old teacher device had saved.
 */
(function () {
  try { localStorage.removeItem("tga_pupil_session"); localStorage.removeItem("tga_pupil_mode"); } catch (e) { /* storage blocked */ }
  window.Tracking = {
    currentPupil() { return null; },
    logAnswer() { /* nothing is recorded */ },
  };
})();
