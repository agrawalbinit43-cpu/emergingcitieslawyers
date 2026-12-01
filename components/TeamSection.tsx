"use client";

import { useEffect, useRef, useState } from "react";
import TeamCarousel from "./TeamCarousel";
import TeamGraph from "./TeamGraph";
import type { TEAM } from "@/lib/content";

type Person = (typeof TEAM)[number];

/* Team: on wide screens the graph sits on the left and follows the two profiles on the right.
   Narrower screens drop the graph and keep the cards (two across on tablets, a list on phones). */

export default function TeamSection({ people }: { people: Person[] }) {
  const [pair, setPair] = useState<string[]>(people.slice(0, 2).map((p) => p.name));
  const [focus, setFocus] = useState<string | null>(null);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-12 gap-x-6 lg:gap-x-10">
      <div className="col-span-12 mb-4 lg:col-span-5 lg:mb-0">
        <div className="lg:sticky lg:top-[92px]">
          <h2 className="note md:pt-[.55em]">Team</h2>
          <div className="hidden lg:mt-6 lg:block">
            <TeamGraph pair={pair} focus={focus} />
            <p className="mt-3 max-w-[38ch] text-[13.5px] leading-[1.5] text-rose/70">
              Gold lines show where the two people on the right studied and worked. Hover over a gold point to read more.
            </p>
          </div>
        </div>
      </div>
      <div className="col-span-12 min-w-0 lg:col-span-7">
        <TeamCarousel people={people} seen={seen} onPair={setPair} onFocus={setFocus} />
      </div>
    </div>
  );
}
