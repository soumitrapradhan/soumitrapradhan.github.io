import { useEffect, useRef } from "react";
import { MAP_COLS, MAP_ROWS, MAP_DATA } from "../../lib/worldMap.js";

// OPTION 02 – GLOBAL GREEN RADAR: dotted world map, big radar with concentric rings,
// rotating sweep beam, pulsing detection points, coordinate grid, soft green glow.
// The rotation / pulses are pure CSS (cheap). The map is painted once on a canvas.

const BLIPS = [
  { x: 62, y: 30, t: 3.2, d: 0 },
  { x: 36, y: 58, t: 4.0, d: 1.1 },
  { x: 70, y: 64, t: 3.6, d: 2.2 },
  { x: 28, y: 34, t: 4.6, d: 0.6 },
  { x: 54, y: 76, t: 3.9, d: 1.8 },
  { x: 78, y: 46, t: 5.0, d: 2.9 },
  { x: 44, y: 22, t: 4.3, d: 3.4 },
];

function decodeMap() {
  const bin = atob(MAP_DATA);
  const cells = new Uint8Array(MAP_COLS * MAP_ROWS);
  for (let i = 0; i < cells.length; i++) cells[i] = (bin.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1;
  return cells;
}

function paintMap(canvas, cells) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, vw < 700 ? 1.5 : 2);
  canvas.width = Math.round(vw * dpr);
  canvas.height = Math.round(vh * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, vw, vh);

  // On phones the map is wider than the screen and centred, so dots stay a readable size.
  const mapW = vw < 700 ? Math.max(vw * 2.2, 780) : vw * 1.04;
  const step = mapW / MAP_COLS;
  const ox = (vw - mapW) / 2;
  const oy = (vh - step * MAP_ROWS) / 2;
  const r = Math.max(0.7, step * 0.17);

  const draw = (radius, style) => {
    ctx.fillStyle = style;
    ctx.beginPath();
    for (let row = 0; row < MAP_ROWS; row++) {
      for (let col = 0; col < MAP_COLS; col++) {
        if (!cells[row * MAP_COLS + col]) continue;
        const x = ox + (col + 0.5) * step;
        if (x < -step || x > vw + step) continue;
        const y = oy + (row + 0.5) * step;
        ctx.moveTo(x + radius, y);
        ctx.arc(x, y, radius, 0, Math.PI * 2);
      }
    }
    ctx.fill();
  };
  draw(r * 2.4, "rgba(0,255,136,0.2)"); // soft glow around each dot
  draw(r, "rgba(0,255,136,0.8)");
}

export default function RadarEnv() {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const cells = decodeMap();
    const paint = () => canvasRef.current && paintMap(canvasRef.current, cells);
    paint();
    let timer;
    let w = window.innerWidth;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (window.innerWidth === w) return; // ignore mobile address-bar height changes
        w = window.innerWidth;
        paint();
      }, 150);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Strong radar at the top of the page (hero), calmer while scrolling through the content.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = rootRef.current;
      if (!el) return;
      const k = Math.min(1, Math.max(0.2, 1 - window.scrollY / (window.innerHeight * 0.9)));
      el.style.setProperty("--fade", k.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={rootRef} className="env-layer in env-radar">
      <div className="env-glow a" />
      <div className="env-glow b" />
      <div className="rd-grid" />
      <div className="rd-halo" />
      <div className="rd-map-wrap">
        <canvas ref={canvasRef} className="rd-map" />
      </div>
      <div className="rd">
        <svg className="rd-svg" viewBox="0 0 400 400">
          {[40, 80, 120, 160].map((r) => (
            <circle key={r} className="rd-ring" cx="200" cy="200" r={r} />
          ))}
          <circle className="rd-ring rd-ring-outer" cx="200" cy="200" r="190" />
          <circle className="rd-ticks" cx="200" cy="200" r="194" />
          <circle className="rd-ticks rd-ticks-major" cx="200" cy="200" r="194" />
          {[0, 30, 60, 90, 120, 150].map((a) => (
            <line key={a} className="rd-spoke" x1="200" y1="12" x2="200" y2="388" transform={`rotate(${a} 200 200)`} />
          ))}
          <circle className="rd-core" cx="200" cy="200" r="3" />
        </svg>
        <div className="rd-sweep" />
        {BLIPS.map((b, i) => (
          <span key={i} className="rd-blip" style={{ left: `${b.x}%`, top: `${b.y}%`, "--t": `${b.t}s`, "--d": `${b.d}s` }} />
        ))}
      </div>
    </div>
  );
}
