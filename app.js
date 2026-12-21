/* Page glue for the invitation: the koi pond behind the card. Tap or click anywhere to feed the koi. */
(() => {
  "use strict";
  const { createPond } = window.AsciiKoi;
  const root = document.documentElement;
  /* the koi always swim: the pond is the point, and it moves slowly */
  const reduce = false;
  const cssVar = n => getComputedStyle(root).getPropertyValue(n).trim();
  const palette = () => ({
    water: cssVar("--pond"), ink: cssVar("--ink"), accent: cssVar("--accent"),
    koiLight: cssVar("--koi-light"), koiDark: cssVar("--koi-dark"), dark: true
  });

  const pond = createPond({ canvas: document.getElementById("pond"), palette, reduce, most: 12 });
  pond.size(innerWidth, innerHeight);

  /* music: browsers block autoplay, so it fades in on the first tap and then loops */
  const music = new Audio("audio/pond.m4a");
  music.loop = true; music.preload = "auto"; music.volume = 0;
  window.pondMusic = music;
  const TARGET = 0.45, FADE = 2500;
  let started = false;
  function startMusic() {
    if (started) return;
    started = true;
    music.play().then(() => {
      const t0 = performance.now();
      const step = now => {
        const k = Math.min(1, (now - t0) / FADE);
        music.volume = TARGET * k;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }).catch(() => { started = false; });
  }
  /* no music in a background tab */
  document.addEventListener("visibilitychange", () => {
    if (!started) return;
    if (document.hidden) music.pause(); else music.play().catch(() => {});
  });

  let fedAt = 0;
  addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    startMusic();
    const now = performance.now();
    if (now - fedAt < 500) return;
    fedAt = now;
    pond.feed(e.clientX, e.clientY);
  });

  addEventListener("resize", () => pond.size(innerWidth, innerHeight));
  pond.start();
})();
