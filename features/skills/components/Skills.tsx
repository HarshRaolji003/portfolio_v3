"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILL_GROUPS } from "../data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Skills section featuring sticky stacking category cards and staggered tag reveals.
 */
export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-skill-card]", sectionEl);

        cards.forEach((card, index) => {
          const tags = card.querySelectorAll<HTMLElement>("[data-skill-tag]");

          if (tags.length > 0) {
            gsap.from(tags, {
              autoAlpha: 0,
              y: 10,
              scale: 0.96,
              duration: 0.4,
              stagger: 0.04,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 82%",
                once: true,
              },
            });
          }

          const nextCard = cards[index + 1];
          if (nextCard) {
            gsap.to(card, {
              scale: 0.97,
              transformOrigin: "top center",
              ease: "none",
              scrollTrigger: {
                trigger: nextCard,
                start: "top 75%",
                end: "top 25%",
                scrub: true,
              },
            });
          }
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-heading"
      className="pt-8 pb-(--section-y) focus:outline-none md:pt-10"
    >
      <div className="mx-auto w-full max-w-(--container-max) px-5 md:px-8">
        {/* Eyebrow */}
        <p className="font-mono text-small uppercase tracking-[0.14em] text-text-secondary">
          SKILLS
        </p>

        {/* Heading */}
        <h2
          id="skills-heading"
          className="mt-3 font-sans text-h2 font-semibold tracking-tight text-text-primary"
        >
          What I reach for
        </h2>

        {/* Sticky stacking skill category cards */}
        <div className="mt-10 flex flex-col gap-6 md:mt-12">
          {SKILL_GROUPS.map((group, index) => {
            const labelId = `skills-group-${group.label
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")}`;
            return (
              <section
                key={group.label}
                data-skill-card
                aria-labelledby={labelId}
                style={{
                  top: `calc(var(--header-height) + 1rem + ${index * 14}px)`,
                }}
                className="sticky rounded-lg border border-border-subtle bg-surface-elevated p-6 shadow-soft transition-shadow duration-200 hover:shadow-lift md:p-8"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3
                    id={labelId}
                    className="font-mono text-small uppercase tracking-[0.14em] text-text-secondary"
                  >
                    {group.label}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="font-mono text-small text-text-muted"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2" role="list">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      data-skill-tag
                      className="rounded-sm border border-border-subtle bg-surface-low px-3 py-1.5 font-mono text-small text-text-primary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
