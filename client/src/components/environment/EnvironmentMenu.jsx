import { useEffect, useRef, useState } from "react";
import { Layers } from "lucide-react";
import { ENVIRONMENTS, setEnv, useEnv } from "../../lib/environment.js";

// The single ENVIRONMENT button in the navbar + its "SELECT ENVIRONMENT" dropdown.
// Keyboard: Enter/Space/ArrowDown opens, Arrow keys/Home/End move, Enter selects, Esc closes.
export default function EnvironmentMenu() {
  const env = useEnv();
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const btn = useRef(null);
  const items = useRef([]);

  const focusItem = (i) => {
    const n = ENVIRONMENTS.length;
    items.current[((i % n) + n) % n]?.focus();
  };

  // close on outside click / tap
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (wrap.current && !wrap.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // move focus to the active option when opened
  useEffect(() => {
    if (open) {
      const i = ENVIRONMENTS.findIndex((e) => e.id === env);
      requestAnimationFrame(() => focusItem(i < 0 ? 0 : i));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const close = (refocus) => {
    setOpen(false);
    if (refocus) btn.current?.focus();
  };

  const onBtnKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
    }
  };

  const onMenuKey = (e) => {
    const i = items.current.indexOf(document.activeElement);
    if (e.key === "Escape") {
      e.preventDefault();
      close(true);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      focusItem(i + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusItem(i - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusItem(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusItem(ENVIRONMENTS.length - 1);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  const choose = (id) => {
    if (id !== env) setEnv(id);
    close(true);
  };

  return (
    <div ref={wrap} className="relative">
      <button
        ref={btn}
        type="button"
        className="env-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Select environment"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onBtnKey}
      >
        <Layers size={16} aria-hidden="true" />
        <span className="hidden md:inline xl:hidden 2xl:inline">Environment</span>
      </button>

      {open && (
        <div className="env-menu" role="menu" aria-label="Select environment" onKeyDown={onMenuKey}>
          <div className="env-menu-title">SELECT ENVIRONMENT</div>
          {ENVIRONMENTS.map((e, i) => {
            const active = e.id === env;
            return (
              <button
                key={e.id}
                ref={(el) => (items.current[i] = el)}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                tabIndex={-1}
                className="env-item"
                onClick={() => choose(e.id)}
              >
                <span className={`env-thumb t-${e.id}`} aria-hidden="true" />
                <span className="env-text">
                  <span className="env-name">
                    {e.name}
                    {active && <span className="env-active">ACTIVE</span>}
                  </span>
                  <span className="env-desc">{e.desc}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
