"use client";

import { useEffect, useRef, useState } from "react";
import { GRAPH_NODES } from "@/lib/content";

/**
 * A slow, quiet line of the institutions where our lawyers studied, practised and worked,
 * sitting on the maroon Team band. Hovering a name (or focusing it by keyboard) pauses the line
 * and shows that institution's one-line note just above it. The list is drawn twice so the loop
 * is seamless; the copy is hidden from screen readers.
 */
export default function Credentials() {
  const root = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<{ i: number; x: number } | null>(null);
  const [live, setLive] = useState(false);

  // the line starts moving only once the Team band scrolls into view
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLive(true); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const show = (i: number, el: HTMLElement) => {
    const box = root.current!.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const x = Math.min(Math.max(r.left + r.width / 2 - box.left, 150), box.width - 150);
    setTip({ i, x });
  };

  const row = (copy: boolean) =>
    GRAPH_NODES.map((n, i) => (
      <li key={`${copy ? "b" : "a"}-${n.label}`} className="cred-item" aria-hidden={copy || undefined}>
        <span
          tabIndex={copy ? -1 : 0}
          aria-describedby={copy ? undefined : "cred-tip"}
          className={`cred-name${tip?.i === i ? " is-on" : ""}`}
          onMouseEnter={(e) => show(i, e.currentTarget)}
          onFocus={(e) => show(i, e.currentTarget)}
        >
          {n.label}
        </span>
      </li>
    ));

  return (
    <div
      ref={root}
      className="cred"
      role="group"
      aria-label="Where our lawyers studied, practised and worked"
      onMouseLeave={() => setTip(null)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setTip(null); }}
    >
      <div className={`cred-band${live ? "" : " is-idle"}${tip ? " is-paused" : ""}`}>
        <ul className="cred-track">
          {row(false)}
          {row(true)}
        </ul>
      </div>
      <p id="cred-tip" role="tooltip" className={`cred-tip${tip ? " is-on" : ""}`} style={{ left: tip?.x ?? 0 }}>
        {tip ? GRAPH_NODES[tip.i].note : ""}
      </p>
    </div>
  );
}
