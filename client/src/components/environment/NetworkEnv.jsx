import useCanvasLoop from "./useCanvasLoop.js";

// OPTION 03 – CYBER NETWORK: connected glowing nodes, green + cyan connection lines,
// floating digital particles and data pulses travelling along the connections.
const GREEN = "0,255,136";
const CYAN = "34,229,240";

function makeNetwork({ ctx, w, h, mobile }) {
  const n = mobile ? 28 : Math.max(36, Math.min(66, Math.round((w * h) / 24000)));
  const maxD = mobile ? 115 : 160;
  const maxD2 = maxD * maxD;

  const nodes = Array.from({ length: n }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 16,
    vy: (Math.random() - 0.5) * 16,
    r: 1.4 + Math.random() * 1.7,
    c: i % 3 === 0 ? CYAN : GREEN,
  }));
  const dust = Array.from({ length: mobile ? 18 : 36 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vy: -(4 + Math.random() * 10),
    r: 0.6 + Math.random() * 1.1,
    a: 0.15 + Math.random() * 0.4,
  }));
  const pulses = [];
  let spawnIn = 0;

  return {
    frame(t, dt) {
      ctx.clearRect(0, 0, w, h);

      for (const p of nodes) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < -20) p.x = w + 20;
        else if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        else if (p.y > h + 20) p.y = -20;
      }

      // connection lines (they breathe slowly = "network pulse")
      const breathe = 0.82 + 0.18 * Math.sin(t * 1.3);
      const edges = [];
      ctx.lineWidth = 1;
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 > maxD2) continue;
          const a = (1 - Math.sqrt(d2) / maxD) * 0.5 * breathe;
          ctx.strokeStyle = `rgba(${(i + j) % 3 === 0 ? CYAN : GREEN},${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
          if (edges.length < 60) edges.push([i, j]);
        }
      }

      // data pulses travelling along connections
      spawnIn -= dt;
      if (spawnIn <= 0 && edges.length && pulses.length < 10) {
        const e = edges[(Math.random() * edges.length) | 0];
        pulses.push({ a: e[0], b: e[1], p: 0, s: 0.7 + Math.random() * 0.6 });
        spawnIn = 0.35 + Math.random() * 0.5;
      }
      for (let k = pulses.length - 1; k >= 0; k--) {
        const q = pulses[k];
        q.p += q.s * dt;
        const A = nodes[q.a];
        const B = nodes[q.b];
        const dx = A.x - B.x;
        const dy = A.y - B.y;
        if (q.p >= 1 || dx * dx + dy * dy > maxD2 * 1.3) {
          pulses.splice(k, 1);
          continue;
        }
        const x = A.x + (B.x - A.x) * q.p;
        const y = A.y + (B.y - A.y) * q.p;
        ctx.fillStyle = `rgba(${CYAN},0.22)`;
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, 6.2832);
        ctx.fill();
        ctx.fillStyle = "rgba(225,255,250,0.95)";
        ctx.beginPath();
        ctx.arc(x, y, 1.9, 0, 6.2832);
        ctx.fill();
      }

      // nodes with a soft halo
      for (const p of nodes) {
        ctx.fillStyle = `rgba(${p.c},0.14)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.4, 0, 6.2832);
        ctx.fill();
        ctx.fillStyle = `rgba(${p.c},0.92)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fill();
      }

      // floating digital particles
      for (const d of dust) {
        d.y += d.vy * dt;
        if (d.y < -4) {
          d.y = h + 4;
          d.x = Math.random() * w;
        }
        ctx.fillStyle = `rgba(${GREEN},${d.a})`;
        ctx.fillRect(d.x, d.y, d.r * 1.6, d.r * 1.6);
      }
    },
  };
}

export default function NetworkEnv() {
  const ref = useCanvasLoop(makeNetwork, 30);
  return (
    <div className="env-layer in env-network">
      <div className="env-glow a" />
      <div className="env-glow b" />
      <canvas ref={ref} className="env-canvas" />
    </div>
  );
}
