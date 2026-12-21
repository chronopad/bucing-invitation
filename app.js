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

  let fedAt = 0;
  addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    const now = performance.now();
    if (now - fedAt < 500) return;
    fedAt = now;
    pond.feed(e.clientX, e.clientY);
  });

  addEventListener("resize", () => pond.size(innerWidth, innerHeight));
  pond.start();
})();
