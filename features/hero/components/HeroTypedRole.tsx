"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";
import { dancingScript } from "@/styles/fonts";

gsap.registerPlugin(useGSAP);

const PHRASES = ["Harsh Raolji", "Software Developer"] as const;

/**
 * Cycles between the developer's name and role with a GSAP typewriter effect.
 * Respects prefers-reduced-motion and keeps screen-reader output static.
 */
export function HeroTypedRole() {
  const containerRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const textEl = textRef.current;
      const cursorEl = cursorRef.current;
      if (!textEl || !cursorEl) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(cursorEl, { display: "inline-block", opacity: 1 });
        gsap.to(cursorEl, {
          opacity: 0,
          duration: 0.5,
          repeat: -1,
          yoyo: true,
          ease: "steps(1)",
        });

        const state = { length: PHRASES[0].length };
        const renderPhrase = (phrase: string) => {
          const sliced = phrase.slice(0, Math.round(state.length));
          textEl.textContent = sliced || "\u200B";
        };

        const tl = gsap.timeline({ repeat: -1 });

        // Hold initial name so visitors read it first
        tl.to({}, { duration: 1.8 });

        // Backspace name -> pause -> type role -> hold
        tl.to(state, {
          length: 0,
          duration: 0.55,
          ease: "none",
          onUpdate: () => renderPhrase(PHRASES[0]),
        });
        tl.to({}, { duration: 0.25 });
        tl.to(state, {
          length: PHRASES[1].length,
          duration: 0.9,
          ease: "none",
          onUpdate: () => renderPhrase(PHRASES[1]),
        });
        tl.to({}, { duration: 2 });

        // Backspace role -> pause -> type name
        tl.to(state, {
          length: 0,
          duration: 0.65,
          ease: "none",
          onUpdate: () => renderPhrase(PHRASES[1]),
        });
        tl.to({}, { duration: 0.25 });
        tl.to(state, {
          length: PHRASES[0].length,
          duration: 0.65,
          ease: "none",
          onUpdate: () => renderPhrase(PHRASES[0]),
        });

        return () => {
          textEl.textContent = PHRASES[0];
        };
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <span ref={containerRef} className="inline">
      <span className="sr-only">Harsh Raolji, Software Developer</span>
      <span
        ref={textRef}
        aria-hidden="true"
        className={cn(
          dancingScript.className,
          "text-2xl font-bold leading-8 text-primary"
        )}
      >
        {PHRASES[0]}
      </span>
      <span
        ref={cursorRef}
        aria-hidden="true"
        className="ml-0.5 hidden h-[1.05em] w-0.5 translate-y-0.5 bg-primary align-baseline"
      />
    </span>
  );
}
