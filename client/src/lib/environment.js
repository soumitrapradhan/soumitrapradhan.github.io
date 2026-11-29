import { useEffect, useState } from "react";

// The four background environments. The choice is stored in localStorage and
// mirrored on <html data-env="..."> so CSS and components can react to it.
export const ENVIRONMENTS = [
  { id: "matrix", name: "Matrix Rain", desc: "Falling binary rain with emerald glow and scanlines." },
  { id: "radar", name: "Global Green Radar", desc: "Dotted world map with a rotating radar scanner." },
  { id: "network", name: "Cyber Network", desc: "Glowing nodes linked by green and cyan connections." },
  { id: "bluematrix", name: "Blue Matrix", desc: "Electric-blue binary rain. The whole site turns blue." },
  { id: "blue", name: "Cyber Blue Surveillance", desc: "Electric-blue grid with scanning light and live traces." },
];

const KEY = "portfolio-environment";
const DEFAULT_ENV = "matrix";

const isValid = (id) => ENVIRONMENTS.some((e) => e.id === id);

export function getEnv() {
  const v = document.documentElement.dataset.env;
  return isValid(v) ? v : DEFAULT_ENV;
}

export function setEnv(id) {
  if (!isValid(id)) return;
  document.documentElement.dataset.env = id;
  try {
    window.localStorage.setItem(KEY, id);
  } catch {
    /* storage blocked (private mode): the choice just isn't remembered */
  }
  window.dispatchEvent(new Event("env-change"));
}

// React hook: returns the active environment id and re-renders when it changes.
export function useEnv() {
  const [env, setLocal] = useState(getEnv);
  useEffect(() => {
    const onChange = () => setLocal(getEnv());
    window.addEventListener("env-change", onChange);
    return () => window.removeEventListener("env-change", onChange);
  }, []);
  return env;
}

// Restore the saved choice as soon as this file is first imported (before the first render).
if (typeof document !== "undefined") {
  let saved = DEFAULT_ENV;
  try {
    const v = window.localStorage.getItem(KEY);
    if (isValid(v)) saved = v;
  } catch {
    /* ignore */
  }
  document.documentElement.dataset.env = saved;
}
