import useCanvasLoop from "./useCanvasLoop.js";

// OPTION 04 – CYBER BLUE SURVEILLANCE: deep navy, electric-blue glowing grid, scanning light,
// animated digital connections (data pulses running along circuit-like grid lines), cyan ambient glow.
// The grid and scanning light are CSS; only the moving pulses use a canvas.
const BLUE = "47,155,255";
const CYAN = "34,229,240";

function makeTraces({ ctx, w, h, mobile }) {
  const cell = w <= 640 ? 44 : 56; // must match the CSS grid size in environment.css
  const gw = Math.floor(w / cell);
  const gh = Math.floor(h / cell);
  const count = mobile ? 8 : 16;

  // Build random circuit-like paths that follow the grid lines.
  const paths = [];
  for (let n = 0; n < count; n++) {
    let gx = 1 + Math.floor(Math.random() * Math.max(1, gw - 1));
    let gy = 1 + Math.floor(Math.random() * Math.max(1, gh - 1));
    let horizontal = Math.random() > 0.5;
    const pts = [[gx * cell, gy * cell]];
    const segs = 3 + Math.floor(Math.random() * 4);
    for (let s = 0; s < segs; s++) {
      const len = 2 + Math.floor(Math.random() * 4);
      let dir = Math.random() > 0.5 ? 1 : -1;
      if (horizontal) {
        if (gx + dir * len < 0 || gx + dir * len > gw) dir = -dir;
        gx = Math.max(0, Math.min(gw, gx + dir * len));
      } else {
        if (gy + dir * len < 0 || gy + dir * len > gh) dir = -dir;
        gy = Math.max(0, Math.min(gh, gy + dir * len));
      }
      pts.push([gx * cell, gy * cell]);
      horizontal = !horizontal;
    }
    const lens = [];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      const l = Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1]);
      lens.push(l);
      total += l;
    }
    paths.push({ pts, lens, total, s: Math.random() * total, v: 90 + Math.random() * 90 });
  }

  const pointAt = (path, dist) => {
    let d = ((dist % path.total) + path.total) % path.total;
    for (let i = 0; i < path.lens.length; i++) {
      if (d <= path.lens[i]) {
        const f = path.lens[i] ? d / path.lens[i] : 0;
        const a = path.pts[i];
        const b = path.pts[i + 1];
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      }
      d -= path.lens[i];
    }
    return path.pts[path.pts.length - 1];
  };

  return {
    frame(t, dt) {
      ctx.clearRect(0, 0, w, h);
      for (const p of paths) {
        // faint circuit trace + corner nodes
        ctx.strokeStyle = `rgba(${BLUE},0.16)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.pts[0][0], p.pts[0][1]);
        for (let i = 1; i < p.pts.length; i++) ctx.lineTo(p.pts[i][0], p.pts[i][1]);
        ctx.stroke();
        ctx.fillStyle = `rgba(${CYAN},0.5)`;
        for (const q of p.pts) ctx.fillRect(q[0] - 1.5, q[1] - 1.5, 3, 3);

        // travelling pulse with a fading tail
        p.s += p.v * dt;
        ctx.lineWidth = 2;
        for (let k = 0; k < 8; k++) {
          const a = pointAt(p, p.s - k * 9);
          const b = pointAt(p, p.s - (k + 1) * 9);
          ctx.strokeStyle = `rgba(${CYAN},${((1 - k / 8) * 0.9).toFixed(2)})`;
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
        }
        const head = pointAt(p, p.s);
        ctx.fillStyle = `rgba(${CYAN},0.25)`;
        ctx.beginPath();
        ctx.arc(head[0], head[1], 6, 0, 6.2832);
        ctx.fill();
        ctx.fillStyle = "rgba(225,250,255,0.95)";
        ctx.beginPath();
        ctx.arc(head[0], head[1], 2, 0, 6.2832);
        ctx.fill();
      }
    },
  };
}

export default function BlueEnv() {
  const ref = useCanvasLoop(makeTraces, 30);
  return (
    <div className="env-layer in env-blue">
      <div className="env-glow a" />
      <div className="env-glow b" />
      <div className="bl-grid" />
      <canvas ref={ref} className="env-canvas" />
      <div className="bl-scan" />
    </div>
  );
}
