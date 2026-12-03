"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface PageScrollBackgroundProps {
  children: ReactNode;
}

/**
 * Smoothly transitions the page canvas background between --brand-cream
 * (Hero, Skills) and --surface-band (About, Contact) on scroll.
 */
export function PageScrollBackground({ children }: PageScrollBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const containerEl = containerRef.current;
      if (!containerEl) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rootStyles = getComputedStyle(document.documentElement);
        const baseBg =
          rootStyles.getPropertyValue("--brand-cream").trim() || "#fcf2e5";
        const bandBg =
          rootStyles.getPropertyValue("--surface-band").trim() || "#f5e6d2";

        const aboutEl = containerEl.querySelector<HTMLElement>("#about");
        const skillsEl = containerEl.querySelector<HTMLElement>("#skills");
        const contactEl = containerEl.querySelector<HTMLElement>("#contact");

        gsap.set(containerEl, { backgroundColor: baseBg });

        if (aboutEl) {
          gsap.fromTo(
            containerEl,
            { backgroundColor: baseBg },
            {
              backgroundColor: bandBg,
              ease: "none",
              scrollTrigger: {
                trigger: aboutEl,
                start: "top 65%",
                end: "top 30%",
                scrub: true,
              },
            }
          );
        }

        if (skillsEl) {
          gsap.fromTo(
            containerEl,
            { backgroundColor: bandBg },
            {
              backgroundColor: baseBg,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: skillsEl,
                start: "top 65%",
                end: "top 30%",
                scrub: true,
              },
            }
          );
        }

        if (contactEl) {
          gsap.fromTo(
            containerEl,
            { backgroundColor: baseBg },
            {
              backgroundColor: bandBg,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: contactEl,
                start: "top 65%",
                end: "top 30%",
                scrub: true,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="bg-background">
      {children}
    </div>
  );
}
