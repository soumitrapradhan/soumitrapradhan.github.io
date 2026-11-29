import useCanvasLoop from "./useCanvasLoop.js";

// OPTION 01 – MATRIX RAIN (default): falling 0 and 1, subtle scanlines, emerald ambient lighting.
const GREEN = { bg: "2,8,5", fg: "0,255,136", hi: "215,255,232" };
const BLUE = { bg: "2,6,16", fg: "47,155,255", hi: "205,232,255" };

function makeMatrix({ ctx, w, h, mobile }, c) {
  const size = mobile ? 15 : 18;
  const cols = Math.ceil(w / size);
  const rows = Math.ceil(h / size);
  const y = Array.from({ length: cols }, () => -Math.random() * rows * 0.6 + Math.random() * rows);
  const speed = Array.from({ length: cols }, () => 7 + Math.random() * 11); // rows per second
  const lastRow = new Array(cols).fill(-1);

  ctx.fillStyle = `rgb(${c.bg})`;
  ctx.fillRect(0, 0, w, h);
  ctx.font = `${size}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.textBaseline = "top";

  return {
    frame(t, dt, isStill) {
      if (isStill) {
        // "Reduce motion": one still picture made of scattered digits.
        for (let i = 0; i < cols; i++) {
          for (let k = 0; k < 7; k++) {
            ctx.fillStyle = `rgba(${c.fg},${(0.12 + Math.random() * 0.55).toFixed(2)})`;
            ctx.fillText(Math.random() > 0.5 ? "1" : "0", i * size, Math.floor(Math.random() * rows) * size);
          }
        }
        return;
      }
      ctx.fillStyle = `rgba(${c.bg},0.09)`; // fading trail
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < cols; i++) {
        y[i] += speed[i] * dt;
        const row = Math.floor(y[i]);
        if (row !== lastRow[i] && row >= 0) {
          lastRow[i] = row;
          ctx.fillStyle = Math.random() < 0.07 ? `rgba(${c.hi},0.95)` : `rgba(${c.fg},0.85)`;
          ctx.fillText(Math.random() > 0.5 ? "1" : "0", i * size, row * size);
        }
        if (row > rows && Math.random() > 0.975) {
          y[i] = -Math.random() * 12;
          lastRow[i] = -1;
        }
      }
    },
  };
}

const makeGreen = (a) => makeMatrix(a, GREEN);
const makeBlue = (a) => makeMatrix(a, BLUE);

export default function MatrixEnv() {
  const ref = useCanvasLoop(makeGreen, 30);
  return (
    <div className="env-layer in env-matrix">
      <canvas ref={ref} className="env-canvas" />
      <div className="env-glow a" />
      <div className="env-glow b" />
      <div className="env-scanlines" />
    </div>
  );
}

// 05 – BLUE MATRIX: the same binary rain in electric blue; the whole site turns blue.
export function BlueMatrixEnv() {
  const ref = useCanvasLoop(makeBlue, 30);
  return (
    <div className="env-layer in env-bluematrix">
      <canvas ref={ref} className="env-canvas" />
      <div className="env-glow a" />
      <div className="env-glow b" />
      <div className="env-scanlines" />
    </div>
  );
}
