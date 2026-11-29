import { useEffect, useRef } from "react";

// Shared animation loop for the canvas environments (Matrix, Network, Blue).
//  - Runs at a capped frame rate (default 30 fps) to save CPU/battery.
//  - Pauses while the browser tab is hidden.
//  - Draws a single still frame when the visitor prefers reduced motion.
//  - Caps pixel density on phones and ignores tiny height changes (mobile address bar).
// `factory({ ctx, w, h, mobile })` must return { frame(timeSeconds, deltaSeconds, isStill) }.
export default function useCanvasLoop(factory, fps = 30) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene = null;
    let raf = 0;
    let last = 0;
    let sizeW = 0;
    let sizeH = 0;
    let resizeTimer = 0;

    const setup = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, w < 700 ? 1.5 : 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sizeW = w;
      sizeH = h;
      scene = factory({ ctx, w, h, mobile: w < 700 });
      if (still) scene.frame(0, 0, true);
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (last && now - last < 1000 / fps) return;
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0.016;
      last = now;
      scene.frame(now / 1000, dt, false);
    };
    const start = () => {
      if (still || raf) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onVisibility = () => (document.hidden ? stop() : start());
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        if (w === sizeW && Math.abs(h - sizeH) < 150) return; // mobile address bar only
        stop();
        setup();
        start();
      }, 150);
    };

    setup();
    start();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);
    return () => {
      stop();
      clearTimeout(resizeTimer);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
