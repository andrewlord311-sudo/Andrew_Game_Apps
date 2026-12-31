/* The map: lays 34 stops along a winding quay and moves the child along it.
   HARBOUR.openStops (array of stop numbers) says which are ready; without it, all are.
   Reads localStorage harbour.v1 through HARBOUR.store; writes only seen.bottle and seen.party. */
(function () {
  const H = window.HARBOUR, A = window.MAPART, $ = id => document.getElementById(id), world = $("world"), scroller = $("scroll"), stage = $("map");
  const stops = H.stops, open = Array.isArray(H.openStops) ? H.openStops : null, isOpen = n => !open || open.includes(n), quiet = matchMedia("(prefers-reduced-motion: reduce)");
  const YEARS = { R: "Reception", Y1: "Year 1", Y2: "Year 2" }, counts = {};
  const doneOf = n => { const d = H.store.get().done[n]; return Array.isArray(d) ? d : []; };
  const stagesOf = s => counts[s.stop] || s.stages || Math.max(3, ...doneOf(s.stop));
  const isDone = s => { const d = doneOf(s.stop), n = stagesOf(s); for (let i = 1; i <= n; i++) if (!d.includes(i)) return false; return true; };
  const url = (s, more = "") => `/maths/games/${s.slug}/?stop=${s.stop}${more}`;
  let P = [], W = 0, V = 0, HH = 0, near = null, next = null, glide = 0;

  // Where to open: the next stop; if every open stop is finished, the last of those; if the whole quay is, the treasure island (null).
  const here = () => next || (stops.every(isDone) ? null : stops.filter(s => isOpen(s.stop)).pop() || stops[0]);

  // ------------------------------------------------------------ laying it out
  function build() {
    V = scroller.clientWidth; HH = scroller.clientHeight;
    const U = Math.min(HH, V * 1.5), S = Math.max(84, U * .21), dx = Math.max(S * 1.1, U * .245), tall = HH > V * 1.15;
    const start = tall ? U * .4 : U * 1.02, yMax = HH - 108, yMin = Math.min(yMax - 24, Math.max(HH * .6, S * 1.2 + HH * .16)), mid = (yMin + yMax) / 2, amp = (yMax - yMin) / 2;
    const X = i => start + (i - 1) * dx, Y = i => mid + amp * Math.sin((i - 1) * .97 + (tall ? 1.4 : .2)), hor = HH * .4, pw = U * .052, q = [];
    W = Math.round(X(34) + U * .95);
    next = stops.find(s => isOpen(s.stop) && !isDone(s)) || null;
    const put = (x, bottom, w, h, html, cls = "", tag = "div", more = "") => q.push(`<${tag} class="mp-it ${cls}" ${more} style="left:${Math.round(x)}px;top:${Math.round(bottom - h)}px;width:${Math.round(w)}px;height:${Math.round(h)}px">${html}</${tag}>`);
    const tap = (x, b, w, h, html, on, label, cls = "") => put(x, b, w, h, html, "mp-tap " + cls, "button", `type="button" tabindex="-1" data-on="${on}" aria-label="${label}"`);
    const a = A.art, k = A.kit;

    // Sky and the far side of the water
    [[.3, .13, .3], [2.1, .2, .22], [3.6, .1, .3], [5.3, .17, .24], [6.6, .1, .28], [8.2, .2, .22], [9.4, .12, .3]].forEach(([x, y, w]) => put(U * x, HH * y + U * w * .22, U * w, U * w * .45, a.cloud, "mp-drift"));
    [[.72, .06], [8, .08], [8.9, .06]].forEach(([x, s]) => put(U * x, hor + U * .012, U * s, U * s, a.sailboat));
    // The beach
    const beachEnd = X(9.6), sandTop = HH * .455;
    const land = `<svg viewBox="0 0 ${W} ${HH}" preserveAspectRatio="none" aria-hidden="true"><path d="M-9,${sandTop + 8} C${U * .5},${sandTop - HH * .03} ${beachEnd * .5},${sandTop + HH * .03} ${beachEnd * .8},${sandTop + HH * .02} C${beachEnd * .98},${sandTop + HH * .05} ${beachEnd * .9},${HH * .72} ${beachEnd * 1.02},${HH + 9} H-9 Z" fill="#fff" opacity=".9" transform="translate(${U * .03} ${-U * .012})"/>
      <path d="M-9,${sandTop + 8} C${U * .5},${sandTop - HH * .03} ${beachEnd * .5},${sandTop + HH * .03} ${beachEnd * .8},${sandTop + HH * .02} C${beachEnd * .98},${sandTop + HH * .05} ${beachEnd * .9},${HH * .72} ${beachEnd * 1.02},${HH + 9} H-9 Z" fill="#e9bf72"/>
      <path d="M-9,${sandTop + 20} C${U * .5},${sandTop} ${beachEnd * .5},${sandTop + HH * .05} ${beachEnd * .78},${sandTop + HH * .045} C${beachEnd * .94},${sandTop + HH * .08} ${beachEnd * .86},${HH * .74} ${beachEnd * .97},${HH + 9} H-9 Z" fill="#ffe0a0"/>
      <g fill="none" stroke="#efc987" stroke-width="4" stroke-linecap="round">${Array.from({ length: 16 }, (_, i) => `<path d="M${beachEnd * (.03 + i * .052)},${HH * (.56 + (i * 7 % 5) * .085)} q22,-9 44,0 t44,0"/>`).join("")}</g></svg>`;
    // The boardwalk: one long stroke, its boards made with a dashed one
    const pts = [[-60, Y(1) - 10], ...stops.map((_, i) => [X(i + 1), Y(i + 1)]), [X(34) + U * .31, HH * .7]];
    let d = `M${pts[0]}`; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]; d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`; }
    const posts = pts.slice(1).flatMap(([x, y], i) => i < 9 || i > 32 ? [] : [[x - dx * .3, null], [x + dx * .2, null]].map(([px]) => { const t = (px - start) / dx + 1, py = Y(Math.min(34, t)); return `M${px},${py} v${pw * 1.15}`; })).join(" ");
    const path = `<svg viewBox="0 0 ${W} ${HH}" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${posts}" stroke="#2b2250" stroke-width="${pw * .34}"/><path d="${posts}" stroke="#a9682f" stroke-width="${pw * .2}"/><path d="${d}" stroke="#2b2250" stroke-opacity=".2" stroke-width="${pw + 6}" transform="translate(0 ${pw * .32})"/>
      <path d="${d}" stroke="#2b2250" stroke-width="${pw + 6}"/><path d="${d}" stroke="#e8b476" stroke-width="${pw}"/><path d="${d}" stroke="#8a5326" stroke-width="${pw}" stroke-dasharray="2.6 ${pw * .42}" stroke-linecap="butt"/><path d="${d}" stroke="#ffe3b2" stroke-width="${pw * .1}" stroke-opacity=".75"/></g></svg>`;

    put(-U * .22, sandTop + U * .03, U * 1.3, U * .29, a.dunes);
    put(U * 1.28, sandTop + U * .035, U * .52, U * .24, a.huts); put(U * 2.02, sandTop + U * .035, U * .52, U * .24, a.huts);
    put(U * 1.79, sandTop + U * .06, U * .24, U * .21, a.parasol);
    // A bottle for every third finished stop, holding an earlier stop's hardest stage. Placed first, so no scenery sits on top of it.
    const fin = stops.filter(s => isOpen(s.stop) && isDone(s)), made = Math.floor(fin.length / 3), seen = H.store.get().seen.bottle || 0;
    let bottle = null;
    if (made > seen) {
      const pick = fin[(made - 1) % Math.max(1, fin.length - 1)], w = Math.max(96, U * .17), h = w * .64, at = here() ? stops.indexOf(here()) + 1 : 34, clear = i => HH - 96 - Math.max(Y(i - .4), Y(i), Y(i + .4)) - pw > h, i = [0, .6, -.6, 1.2].map(k => at + k).find(i => i > .9 && i < 34.5 && clear(i));
      const spot = i || at, y = i ? Math.max(Y(i - .4), Y(i), Y(i + .4)) + pw + h + 4 : HH - 92, dry = X(spot) < beachEnd * .82;
      bottle = { i: spot, draw: () => put(Math.max(8, X(spot) - w / 2), y, w, h, dry ? a.bottle.replace(/<path d="M4,82[^>]*>/, '<path d="M10,84 q60,-16 126,0 q-60,12 -126,0 Z" fill="#e2b25f"/>') : a.bottle, "mp-bottle", "a", `href="${url(pick, "&amp;stage=" + stagesOf(pick))}" data-bottle="${made}" aria-label="A bottle with a surprise from stop ${pick.stop}, ${pick.game}"`) };
    }
    const spare = (i, w, h, art, on, label) => { if (bottle && Math.abs(bottle.i - i) < 1.3) return; const up = Y(i) > mid, y = up ? Math.max(sandTop + h * .9, Y(i) - S * 1.2) : Math.min(HH - 92, Y(i) + pw + h * 1.05); if (up || HH - Y(i) > h + 120) (on ? tap : put)(X(i) - w / 2, y, w, h, art, on || "", label); };
    spare(3.5, U * .19, U * .145, a.castle, "castle", "A sandcastle"); spare(5.5, U * .12, U * .11, a.pail); spare(2.5, U * .2, U * .06, a.shells); spare(6.2, U * .19, U * .145, a.castle, "castle", "A sandcastle");
    [[10.6, "buoy"], [12, "gull"], [13.2, "sailboat"], [18.4, "sailboat"], [19.6, "buoy"], [24.4, "gull"], [25.6, "sailboat"], [31.4, "buoy"], [32.4, "sailboat"]].forEach(([i, k]) => { if (HH - Y(i) > U * .2 + 110) spare(i, U * (k === "buoy" ? .08 : .13), U * .12, a[k]); });
    // The town
    const townW = U * .98, ty = HH * .455;
    tap(X(9.7), ty + U * .01, U * .27, U * .37, a.mill, "mill", "A windmill", "mp-spin");
    put(X(10.7), ty, townW, townW * 260 / 620, k.town); put(X(14.4), ty, townW, townW * 260 / 620, k.town, "mp-flip"); 
    put(X(17.6), ty + U * .045, U * .66, U * .06, a.wharf);
    put(X(18.3), ty, U * .3, U * .245, a.stall); tap(X(19.6), ty + U * .02, U * .2, U * .2, k.barrel, "barrel", "A barrel"); put(X(16.9), HH * .2 + U * .1, U * .17, U * .25, a.balloon, "mp-drift");
    // Lighthouse point, then the open sea
    tap(X(20.8), HH * .5, U * .285, U * .456, k.light + `<span style="position:absolute;inset:0;top:0;left:0;right:0;bottom:0">${k.glow}</span>`, "lighthouse", "The lighthouse");
    tap(X(23.3), HH * .52, U * .27, U * .165, k.whale, "whale", "The sea", "mp-whale");
    put(X(24.9), hor + U * .03, U * .34, U * .155, a.island); put(X(27), HH * .51, U * .24, U * .17, a.seal); put(X(28.9), hor + U * .02, U * .26, U * .12, a.island); put(X(30.3), HH * .5, U * .09, U * .135, a.buoy); put(X(31.4), HH * .2 + U * .1, U * .17, U * .25, a.balloon, "mp-drift");
    tap(X(33.1), HH * .52, U * .27, U * .165, k.whale, "whale", "The sea", "mp-whale");
    const all = stops.every(isDone);
    tap(X(34) + U * .26, HH * .7 + U * .05, U * .52, U * .425, a.treasure, "treasure", all ? "See the party again" : "Treasure island", all ? "is-open" : "");
    // Welcome
    const my = tall ? HH * .55 : Y(1) - pw * .4, m = (n, x) => { const f = window.MASCOTS[n]; put(x, my, U * .235, U * .29, `<span class="mp-open">${f({ pose: n === "melody" ? "waveL" : "wave" })}</span><span class="mp-shut">${f({ pose: n === "melody" ? "waveL" : "wave", blink: 1 })}</span>`, "mp-friend"); };
    put(tall ? U * .05 : U * .27, my - U * (tall ? .3 : .235), U * .42, U * .27, a.sign);
    m("melody", U * (tall ? .02 : .2)); m("barnaby", U * (tall ? .27 : .49));

    // The stops
    P = stops.map((s, i) => {
      const n = i + 1, d = doneOf(s.stop), total = stagesOf(s), state = !isOpen(s.stop) ? "soon" : isDone(s) ? "done" : s === next ? "next" : "open", x = X(n), y = Y(n), h = S * 1.13;
      const label = `Stop ${s.stop}. ${s.game}: ${s.title}. ${YEARS[s.year]}. ` + (state === "soon" ? "Coming soon." : state === "done" ? "All finished." : `${d.filter(v => v <= total).length} of ${total} parts finished.`);
      const html = A.boat({ stop: s.stop, slug: s.slug, state, done: d, stages: total, land: x < beachEnd * .93 });
      put(x - S / 2, y - pw * .3, S, h, html, `mp-stop is-${state}`, state === "soon" ? "button" : "a", `${state === "soon" ? 'type="button" aria-disabled="true"' : `href="${url(s)}"`} data-stop="${s.stop}" aria-label="${label.replace(/&/g, "&amp;").replace(/</g, "&lt;")}" title="${label.replace(/&/g, "&amp;").replace(/</g, "&lt;")}"`);
      return { x, y, s };
    });

    if (bottle) bottle.draw();

    world.style.width = W + "px";
    world.innerHTML = `<div class="mp-ripples" style='background-image:${A.ripples}'></div><div class="mp-land" style="inset:0;top:0;left:0;width:${W}px;height:100%">${land}</div>` + q.slice(0, q.findIndex(t => t.includes("mp-stop"))).join("") + `<div class="mp-land" style="top:0;left:0;width:${W}px;height:100%">${path}</div>` + q.slice(q.findIndex(t => t.includes("mp-stop"))).join("");
    if (near) near.disconnect();
    near = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("is-near", e.isIntersecting)), { root: scroller, rootMargin: "0px 12% 0px 12%" });
    world.querySelectorAll(".mp-it").forEach(e => near.observe(e));
  }

  // ------------------------------------------------------------ moving along it
  const limit = x => Math.max(0, Math.min(W - V, x));
  function goTo(x, now) {
    x = limit(x); cancelAnimationFrame(glide);
    if (now || quiet.matches) { scroller.scrollLeft = x; return; }
    const from = scroller.scrollLeft, len = Math.min(1100, 350 + Math.abs(x - from) * .25); let t0 = 0;
    glide = requestAnimationFrame(function step(t) { t0 = t0 || t; const k = Math.min(1, (t - t0) / len); scroller.scrollLeft = from + (x - from) * (k < .5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2); if (k < 1) glide = requestAnimationFrame(step); });
  }
  const centre = n => { const p = P[stops.findIndex(s => s.stop === n)]; return p.x - V / 2; };
  const firstOf = y => stops.find(s => s.year === y).stop;
  $("years").innerHTML = Object.keys(YEARS).map((y, i) => `<button type="button" class="mp-year" data-year="${y}" aria-label="${YEARS[y]}" title="${YEARS[y]}">${A.pennant(i + 1)}</button>`).join("");
  const [t2, t3, sun] = [".mp-t2", ".mp-t3", ".mp-sun"].map(c => stage.querySelector(c)), pens = [...stage.querySelectorAll(".mp-year")], arrows = [...stage.querySelectorAll("[data-go]")];
  let due = false, wasYear = "";
  function look() {                                        // morning on the beach, noon in the town, sunset out at sea
    due = false; const x = scroller.scrollLeft, t = W > V ? x / (W - V) : 0, ramp = (a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
    t2.style.opacity = ramp(.14, .34).toFixed(2); t3.style.opacity = ramp(.64, .92).toFixed(2);
    sun.style.transform = `translate(${(V * (.62 + t * .12)).toFixed(0)}px,${(HH * (.2 - .1 * Math.sin(t * Math.PI) + .17 * ramp(.6, 1))).toFixed(0)}px)`;
    let best = P[0]; P.forEach(p => { if (Math.abs(p.x - x - V / 2) < Math.abs(best.x - x - V / 2)) best = p; });
    if (best.s.year !== wasYear) { wasYear = best.s.year; pens.forEach(b => b.dataset.year === wasYear ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")); }
    arrows[0].classList.toggle("is-end", x < 4); arrows[1].classList.toggle("is-end", x > W - V - 4);
  }
  scroller.addEventListener("scroll", () => { if (!due) { due = true; requestAnimationFrame(look); } }, { passive: true });
  stage.addEventListener("wheel", e => { if (document.querySelector(".mp-party")) return; cancelAnimationFrame(glide); if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); scroller.scrollLeft += e.deltaY * (e.deltaMode ? 30 : 1); } }, { passive: false });
  scroller.addEventListener("touchstart", () => cancelAnimationFrame(glide), { passive: true });
  let drag = null, dragged = false;                         // fingers use the scroller itself; this is for a mouse
  scroller.addEventListener("pointerdown", e => { dragged = false; if (e.pointerType === "mouse" && e.button === 0) { cancelAnimationFrame(glide); drag = { x: e.clientX, from: scroller.scrollLeft, v: 0, last: e.clientX }; } });
  window.addEventListener("pointermove", e => { if (!drag) return; const by = e.clientX - drag.x; if (Math.abs(by) > 6) { dragged = true; scroller.classList.add("is-drag"); } if (dragged) { drag.v = e.clientX - drag.last; drag.last = e.clientX; scroller.scrollLeft = drag.from - by; } });
  window.addEventListener("pointerup", () => { if (!drag) return; const v = drag.v; drag = null; scroller.classList.remove("is-drag"); if (dragged) { if (Math.abs(v) > 3) goTo(scroller.scrollLeft - v * 14); setTimeout(() => { dragged = false; }, 60); } });
  window.addEventListener("pointercancel", () => { drag = null; scroller.classList.remove("is-drag"); });
  scroller.addEventListener("dragstart", e => e.preventDefault());
  window.addEventListener("keydown", e => {
    if (document.querySelector(".mp-party")) { if (e.key === "Escape") endParty(); return; }
    const x = scroller.scrollLeft, to = { ArrowLeft: x - V * .6, ArrowRight: x + V * .6, PageUp: x - V, PageDown: x + V, Home: 0, End: W }[e.key];
    if (to != null) { e.preventDefault(); goTo(to); }
  });
  scroller.addEventListener("focusin", e => { const s = e.target.closest(".mp-stop"); if (s && s.matches(":focus-visible")) goTo(centre(+s.dataset.stop)); });

  // ------------------------------------------------------------ tapping things
  stage.addEventListener("click", e => {
    if (dragged) { e.preventDefault(); e.stopPropagation(); return; }
    const b = e.target.closest("button, a"); if (!b) return;
    if (b.dataset.go) goTo(scroller.scrollLeft + b.dataset.go * Math.max(V * .7, 260));
    else if (b.dataset.year) goTo(b.dataset.year === "R" ? 0 : centre(firstOf(b.dataset.year)));
    else if (b.id === "mute") { H.mute(!H.muted()); showMute(); }
    else if (b.dataset.bottle) H.store.set(d => { d.seen.bottle = +b.dataset.bottle; });
    else if (b.classList.contains("is-soon")) { b.classList.remove("is-snoring"); void b.offsetWidth; b.classList.add("is-snoring"); H.noise("bob"); }
    else if (b.dataset.on === "treasure" && b.classList.contains("is-open")) party(true);
    else if (b.dataset.on) { const c = b.dataset.on, cls = ["is-on", "is-" + c]; b.classList.add(...cls); clearTimeout(b.timer); b.timer = setTimeout(() => b.classList.remove(...cls), 3600); if (c === "whale") H.splash(); else H.noise(c === "castle" ? "snick" : "bob"); }
  }, true);
  function showMute() {
    const off = H.muted(); $("mute").setAttribute("aria-label", off ? "Sound is off" : "Sound is on"); $("mute").setAttribute("aria-pressed", off);
    $("mute").innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5,15 h8 L22,7 V33 L13,25 H5 Z" fill="#2b2250" stroke="#2b2250" stroke-width="3" stroke-linejoin="round"/><path d="${off ? "M28,15 L37,25 M37,15 L28,25" : "M27,14 q5,6 0,12 M32,9 q9,11 0,22"}" fill="none" stroke="#2b2250" stroke-width="4" stroke-linecap="round"/></svg>`;
  }

  // ------------------------------------------------------------ the party: every filled boat sails past
  let sailing = 0;
  // The flag counts the Bobs, so it always says 10. The stop number is the boat's name, on a lifebelt on the hull.
  const belt = n => `<g stroke="#2b2250" stroke-width="4" stroke-linejoin="round"><circle cx="340" cy="367" r="42" fill="#fffdf2"/><path d="${[0, 90, 180, 270].map(a => { const p = (r, d) => { const t = (a + d) * Math.PI / 180; return `${(340 + r * Math.cos(t)).toFixed(1)},${(367 + r * Math.sin(t)).toFixed(1)}`; }; return `M${p(42, -20)} A42,42 0 0 1 ${p(42, 20)} L${p(29, 20)} A29,29 0 0 0 ${p(29, -20)} Z`; }).join(" ")}" fill="#ec4b42" stroke-width="3"/><circle cx="340" cy="367" r="29" fill="#fffdf2"/></g><text x="340" y="381" text-anchor="middle" font-family="'Fredoka One','Arial Rounded MT Bold',sans-serif" font-size="${n > 9 ? 37 : 42}" fill="#2b2250">${n}</text>`;
  function party(mine) {
    if (document.querySelector(".mp-party")) return;
    let list = stops.filter(isDone); if (!mine && list.length < stops.length) list = stops;      // the preview shows the whole fleet
    const el = document.createElement("div"); el.className = "mp-party"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "The harbour party");
    el.innerHTML = `<div class="mp-works">${[[20, 14, "#ffd34d", 0], [50, 9, "#ff8fae", .9], [74, 19, "#8ff0c0", 1.8], [36, 24, "#9fd4ff", 2.6]].map(([x, y, c, d]) => `<div class="mp-work" style="left:${x}%;top:${y}%;animation-delay:${d}s">${A.firework(c)}</div>`).join("")}</div><div class="mp-fleet"></div><div class="mp-crowd"></div><button type="button" class="hb-btn hb-btn--round hb-btn--sun mp-close" aria-label="Back to the map"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9,9 L31,31 M31,9 L9,31" stroke="#2b2250" stroke-width="6" stroke-linecap="round"/></svg></button>`;
    stage.appendChild(el); H.scene(el, { time: "night" }); scroller.style.visibility = "hidden";
    const VW = el.clientWidth, VH = el.clientHeight, who = H.who, M = window.MASCOTS, u = Math.min(VW / 6.4, VH * .24), cast = [who.dollop({ pose: "happy" }), M.melody({ pose: "cheer" }), who.fettle({ pose: "happy" }), who.snick({ pose: "happy" }), M.barnaby({ pose: "cheer" }), who.twill({ pose: "happy" })];
    el.querySelector(".mp-crowd").innerHTML = cast.map((c, i) => `<div style="left:${(VW - u * 6) / 2 + u * i}px;width:${u}px;height:${u * [1, 1.15, 1.2, .8, 1.15, 1.5][i]}px;animation-delay:${-i * .27}s">${c}</div>`).join("");
    el.querySelector(".mp-close").onclick = endParty; el.querySelector(".mp-close").focus({ preventScroll: true });
    const fleet = el.querySelector(".mp-fleet"), bw = Math.min(VW * .62, VH * .5), still = quiet.matches; let i = 0;
    const run = ++sailing, launch = () => {
      if (run !== sailing) return;
      const s = list[i % list.length], b = H.boat({ flag: 10, colour: A.HULL[s.slug] }), d = document.createElement("div"), lane = i % 2, bh = bw / b.ratio;
      d.className = "mp-sail"; d.style.cssText = `top:${VH * (lane ? .8 : .7) - bh}px;width:${bw}px;height:${bh}px;z-index:${lane + 1};--far:${VW}px;animation-duration:${(9 * (VW + bw) / (VW + VH * .5)).toFixed(1)}s`;
      d.innerHTML = `<div class="mp-helm" style="left:24%;top:-13%;width:30%;height:42%">${who[A.WHO[s.slug]]({ pose: "happy" })}</div>${b.svg.replace(/<\/svg>$/, belt(s.stop) + "</svg>")}${b.seats.map(p => `<div class="mp-seat" style="left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%">${H.bob({ look: "happy" })}</div>`).join("")}`;
      if (still) fleet.innerHTML = ""; else d.addEventListener("animationend", e => { if (e.target === d) { d.remove(); } });
      fleet.appendChild(d); if (i % 5 === 0) H.cheer(); i++;
      if (i < list.length) setTimeout(launch, still ? 2600 : Math.max(2400, 9000 * bw * .62 / (VW + bw)));
      else setTimeout(() => { if (run === sailing) { i = 0; launch(); } }, still ? 5000 : 9000);
    };
    launch();
  }
  function endParty() { sailing++; const p = document.querySelector(".mp-party"); if (p) p.remove(); scroller.style.visibility = ""; H.store.set(d => { d.seen.party = 1; }); }

  // ------------------------------------------------------------ begin
  function home() { const s = here(); goTo(s ? (P[stops.indexOf(s)].x < V * .9 ? 0 : centre(s.stop)) : centre(34) + V * .3, true); look(); }
  function start() { build(); home(); }
  showMute(); start();
  let timer = 0, size = V + "x" + HH;
  window.addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(() => { const now = scroller.clientWidth + "x" + scroller.clientHeight; if (now === size) return; size = now; const at = W > V ? (scroller.scrollLeft + V / 2) / W : 0; build(); goTo(at * W - V / 2, true); look(); }, 160); });
  window.addEventListener("pageshow", e => { if (e.persisted) start(); });
  // Each open game says how many stages it has. Only asked for when we know which games exist.
  if (open) {
    const slugs = [...new Set(stops.filter(s => isOpen(s.stop)).map(s => s.slug))]; let left = slugs.length;
    slugs.forEach(slug => { const t = document.createElement("script"); t.src = `/maths/games/${slug}/questions.js`; t.onload = t.onerror = () => {
      const Q = window[slug.toUpperCase().replace(/-/g, "_") + "_QUESTIONS"]; let changed = false;
      if (Q && Q.stages) stops.filter(s => s.slug === slug).forEach(s => { const n = Q.stages(s.stop); if (n && n !== stagesOf(s)) changed = true; if (n) counts[s.stop] = n; });
      slugs.changed = slugs.changed || changed; if (!--left) { if (slugs.changed) start(); finale(); } }; document.head.appendChild(t); });
  } else finale();
  function finale() { if (/[?&]party=1/.test(location.search)) party(false); else if (stops.every(isDone) && !H.store.get().seen.party) party(true); }
  window.HARBOUR_MAP = { goTo, party, endParty, state: () => ({ next: next && next.stop, x: scroller.scrollLeft, width: W, at: P.map(p => Math.round(p.x)) }) };
})();
