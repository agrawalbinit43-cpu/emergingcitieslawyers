"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AGREED_EVENT, MENU_EVENT, hasAgreed } from "@/lib/lock";
import { WRAP } from "@/lib/ui";
import Credentials from "@/components/Credentials";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* The hero is type only: the headline spans the page, the lede sits low on the right (a Swiss, asymmetric layout).
   The institutions run as a quiet line along the foot of the hero (components/Credentials.tsx). */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reveal = root.current!.querySelectorAll("[data-hero]");
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => gsap.set(reveal, { autoAlpha: 1 }));
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // a soft gold light wanders slowly behind the headline, only while the hero is on screen
        const glow = root.current!.querySelector(".hero-glow");
        const wander = gsap.to(glow, { "--gx": "58%", "--gy": "66%", duration: 9, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true });
        ScrollTrigger.create({ trigger: root.current, start: "top bottom", end: "bottom top", onToggle: (st) => (st.isActive ? wander.play() : wander.pause()) });

        // leaving the hero, the text lifts a little (fromTo with opacity: created while the hero is still hidden)
        const away = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.fromTo(".hero-text", { yPercent: 0 }, { yPercent: -12, ease: "none", scrollTrigger: away });

        const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
        tl.set(reveal, { autoAlpha: 1 })
          .from(".stagger > span > span", { yPercent: 110, duration: 1.3, stagger: 0.1 }, 0)
          .from(".lede", { autoAlpha: 0, y: 18, duration: 1.2 }, 0.45);

        // the first visit waits behind the disclaimer; the choreography starts once it is accepted
        const start = () => tl.play();
        if (hasAgreed()) start();
        else window.addEventListener(AGREED_EVENT, start, { once: true });
        return () => window.removeEventListener(AGREED_EVENT, start);
      });
    },
    { scope: root },
  );

  return (
    <header ref={root} id="top" className="on-maroon relative flex min-h-svh flex-col overflow-hidden bg-maroon text-rose">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" style={{ ["--gx" as string]: "72%", ["--gy" as string]: "40%" }} />
      <div className={`${WRAP} pointer-events-none relative z-10 flex flex-1 flex-col`}>
        <nav aria-label="Primary" className="pointer-events-auto flex items-start justify-between py-7">
          <a className="mark" href="#top" aria-label="Emerging Cities Lawyers, home">
            <span>Emerging</span>
            <span>Cities</span>
            <span>Lawyers</span>
          </a>
          <div className="flex items-center gap-7 font-display text-sm font-semibold">
            <a href="#contact" className="hidden underline-offset-4 hover:underline md:inline">
              Contact
            </a>
            <a href="/pro-bono" className="hidden underline-offset-4 hover:underline md:inline">
              Pro bono
            </a>
            <button
              onClick={(e) => window.dispatchEvent(new CustomEvent(MENU_EVENT, { detail: e.currentTarget }))}
              aria-controls="menu"
              className="cursor-pointer border border-line-rose px-3.5 py-2 transition-colors hover:border-gold hover:bg-gold hover:text-maroon"
            >
              Index
            </button>
          </div>
        </nav>

        <div className="hero-text pointer-events-auto flex flex-1 flex-col justify-start pb-14 pt-[clamp(32px,9svh,88px)] md:justify-end md:pb-[clamp(40px,7vh,80px)] md:pt-6 [--h1:14vw] md:[--h1:clamp(64px,10.5vw,168px)]">
          <h1 data-hero className="stagger" aria-label="Law for emerging India.">
            <span aria-hidden="true"><span>Law for</span></span>
            <span aria-hidden="true" className="max-md:pl-[.8em]!"><span>emerging</span></span>
            <span aria-hidden="true"><span>India.</span></span>
          </h1>
          <p data-hero className="lede mt-[clamp(28px,5vh,48px)] max-w-[30em] text-[clamp(17px,1.3vw,20px)] leading-[1.6] text-rose/75 hyphens-manual [text-wrap:pretty] md:text-justify md:ml-auto md:-mt-[calc(var(--h1)*0.3)] md:w-[38%]">
            We are an AI-native law firm for emerging businesses, emerging cities, and audacious individuals. Our lawyers trained at leading law schools and firms in India and abroad. We aspire to take that standard of counsel beyond big legal budgets. We use AI for everything automatable, and aim to make the experience of consuming legal services joyful.
          </p>
        </div>
      </div>
      {/* edge to edge, so the names enter at one side of the screen and leave at the other */}
      <div className="hero-cred relative z-10 pb-[clamp(20px,3.5vh,36px)]">
        <Credentials />
      </div>
    </header>
  );
}
