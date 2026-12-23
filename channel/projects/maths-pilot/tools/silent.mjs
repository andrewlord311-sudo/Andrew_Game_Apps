// Silent test browsers: nothing reaches the speakers, while the game's own sound code still runs and keeps time.
// Use: import { silent } from './silent.mjs'; await silent(contextOrPage);  before the first goto.
export const silent = c => c.addInitScript(() => {
  const connect = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (to, ...rest) {
    if (!(to instanceof AudioDestinationNode)) return connect.call(this, to, ...rest);
    const g = to.context.createGain(); g.gain.value = 0; connect.call(this, g); connect.call(g, to); return to;
  };
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { this.muted = true; return play.call(this); };
});
