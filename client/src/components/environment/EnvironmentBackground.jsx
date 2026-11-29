import { useEffect, useRef, useState } from "react";
import "../../environment.css";
import { useEnv } from "../../lib/environment.js";
import MatrixEnv, { BlueMatrixEnv } from "./MatrixEnv.jsx";
import RadarEnv from "./RadarEnv.jsx";
import NetworkEnv from "./NetworkEnv.jsx";
import BlueEnv from "./BlueEnv.jsx";

const VIEWS = { matrix: MatrixEnv, radar: RadarEnv, network: NetworkEnv, blue: BlueEnv, bluematrix: BlueMatrixEnv };
const FADE_MS = 700; // crossfade length (keep in sync with --env-fade in environment.css)

// Fixed background behind the whole site. Only the selected environment is mounted.
// On change, the new environment fades in over the old one (~700 ms), then the old
// one is unmounted, which stops its animation completely.
export default function EnvironmentBackground() {
  const env = useEnv();
  const [layers, setLayers] = useState(() => [{ key: 0, id: env }]);
  const seq = useRef(0);
  const timer = useRef(0);

  useEffect(() => {
    setLayers((prev) => (prev[prev.length - 1].id === env ? prev : [...prev, { key: ++seq.current, id: env }]));
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLayers((prev) => prev.slice(-1)), FADE_MS + 100);
  }, [env]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div className="env-stack" aria-hidden="true">
      {layers.map((l) => {
        const View = VIEWS[l.id];
        return <View key={l.key} />;
      })}
      <div className="env-shade" />
    </div>
  );
}
