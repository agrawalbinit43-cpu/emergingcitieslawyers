"use client";

import { useState } from "react";
import { GRAPH_NODES as NODES, GRAPH_PEOPLE, GRAPH_VIEW as VIEW } from "@/lib/content";

/* The hero graph, retold for the team. The two people on screen become the hubs, and gold threads run
   to the places they studied and worked; every other point stays as a faint field. Hovering a card (focus)
   brightens that person's threads. Hovering or focusing a lit point shows its note. */

const HUBS = [
  { x: 330, y: 455 },
  { x: 480, y: 505 },
];

const first = (n: string) => n.split(" ")[0];

export default function TeamGraph({ pair, focus }: { pair: string[]; focus: string | null }) {
  const [tip, setTip] = useState<number | null>(null);
  const owns = (name: string, label: string) => !!GRAPH_PEOPLE[name]?.includes(label);
  const label = `Where ${pair.map(first).join(" and ")} studied and worked. ${pair
    .map((n) => `${first(n)}: ${(GRAPH_PEOPLE[n] ?? []).join(", ")}.`)
    .join(" ")}`;

  return (
    <figure className="team-graph relative">
      <svg viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} className="graph block h-auto max-h-[calc(100vh-230px)] w-full overflow-visible" role="img" aria-label={label}>
        {/* faint field, so the wider network stays visible */}
        {NODES.map((n, i) => {
          const h = HUBS[n.x < 400 ? 0 : 1];
          return <line key={`f${i}`} pathLength={1} className="field" x1={h.x} y1={h.y} x2={n.x} y2={n.y} />;
        })}
        {/* gold threads for the pair; keyed on the pair so they draw in afresh each time it changes */}
        <g key={pair.join("|")}>
          {pair.map((name, p) =>
            NODES.map((n, i) =>
              owns(name, n.label) ? (
                <line
                  key={`${p}-${i}`}
                  pathLength={1}
                  className={`thread${focus && focus !== name ? " dim" : ""}${focus === name ? " lit" : ""}`}
                  x1={HUBS[p].x}
                  y1={HUBS[p].y}
                  x2={n.x}
                  y2={n.y}
                />
              ) : null,
            ),
          )}
        </g>
        {NODES.map((n, i) => {
          const on = pair.some((name) => owns(name, n.label));
          return (
            <g
              key={n.label}
              className={`pt ${on ? "on" : "off"}`}
              transform={`translate(${n.x} ${n.y})`}
              onPointerEnter={on ? () => setTip(i) : undefined}
              onPointerLeave={() => setTip((t) => (t === i ? null : t))}
            >
              <circle r={on ? 8 : 5} />
              <text y={34} textAnchor="middle">{n.label}</text>
            </g>
          );
        })}
        {pair.map((name, p) => (
          <g key={name} className="who" transform={`translate(${HUBS[p].x} ${HUBS[p].y})`}>
            <circle className="pulse" r={12} />
            <circle r={12} />
            <text y={-26} textAnchor="middle">{first(name).toUpperCase()}</text>
          </g>
        ))}
      </svg>
      <p
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 max-w-[min(340px,100%)] border-l-2 border-gold bg-maroon-ink/95 px-3.5 py-2.5 text-[13px] leading-[1.5] text-rose shadow-[0_8px_30px_rgba(0,0,0,.35)] transition-opacity duration-300 ${tip === null ? "opacity-0" : "opacity-100"}`}
      >
        {tip !== null ? NODES[tip].note : " "}
      </p>
    </figure>
  );
}
