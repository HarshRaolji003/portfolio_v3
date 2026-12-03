"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { dancingScript } from "@/styles/fonts";
import { HeaderNav } from "./HeaderNav";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Sticky site header with brand link on the left, responsive navigation on the right,
 * and ScrollTrigger-driven hide-on-scroll-down / reveal-on-scroll-up behavior.
 */
export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const isHiddenRef = useRef(false);

  useGSAP(
    () => {
      const headerEl = headerRef.current;
      if (!headerEl) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const showHeader = () => {
          if (!isHiddenRef.current) return;
          isHiddenRef.current = false;
          gsap.to(headerEl, {
            yPercent: 0,
            duration: 0.28,
            ease: "power2.out",
            overwrite: "auto",
          });
        };

        const hideHeader = () => {
          if (isHiddenRef.current || headerEl.matches(":focus-within")) return;
          isHiddenRef.current = true;
          gsap.to(headerEl, {
            yPercent: -100,
            duration: 0.3,
            ease: "power2.out",
            overwrite: "auto",
          });
        };

        const trigger = ScrollTrigger.create({
          start: "top top",
          end: "max",
          onUpdate: (self) => {
            if (self.scroll() <= 64) {
              showHeader();
              return;
            }
            if (self.direction === 1) {
              hideHeader();
            } else if (self.direction === -1) {
              showHeader();
            }
          },
        });

        headerEl.addEventListener("focusin", showHeader);

        return () => {
          headerEl.removeEventListener("focusin", showHeader);
          trigger.kill();
          isHiddenRef.current = false;
        };
      });

      return () => mm.revert();
    },
    { scope: headerRef }
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 h-(--header-height) w-full border-b border-border-subtle bg-background will-change-transform"
    >
      <div className="mx-auto flex h-full w-full max-w-(--container-max) items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          aria-label="HR — Harsh Raolji"
          className={cn(
            dancingScript.className,
            "inline-flex min-h-11 items-center rounded-sm text-2xl font-bold text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          )}
        >
          HR
        </Link>
        <HeaderNav />
      </div>
    </header>
  );
}
