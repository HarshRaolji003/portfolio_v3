"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ArrowUpRight } from "lucide-react";
import { HeroTypedRole } from "./HeroTypedRole";

gsap.registerPlugin(useGSAP, SplitText);

interface HeroContentProps {
  resumeHref: string;
}

/**
 * Client-side Hero presentation with SplitText masked line-by-line headline reveal
 * followed by subtitle and Resume CTA fade-in via GSAP timeline.
 */
export function HeroContent({ resumeHref }: HeroContentProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const resumeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const headingEl = headingRef.current;
      const subtitleEl = subtitleRef.current;
      const resumeEl = resumeRef.current;
      if (!headingEl || !subtitleEl || !resumeEl) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(headingEl, {
          type: "lines",
          mask: "lines",
          aria: "auto",
        });

        const tl = gsap.timeline();

        tl.from(split.lines, {
          yPercent: 100,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
        })
          .from(
            subtitleEl,
            {
              autoAlpha: 0,
              y: 12,
              duration: 0.5,
              ease: "power2.out",
            },
            "-=0.2"
          )
          .from(
            resumeEl,
            {
              autoAlpha: 0,
              y: 12,
              duration: 0.45,
              ease: "power2.out",
            },
            "-=0.25"
          );

        return () => {
          tl.kill();
          split.revert();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="pt-12 pb-(--section-y) md:pt-20">
      <div className="mx-auto w-full max-w-(--container-max) px-5 md:px-8">
        <p className="min-h-8 font-sans text-body-lg leading-8 text-text-secondary">
          Hi, I&apos;m <HeroTypedRole />
        </p>

        <h1
          ref={headingRef}
          className="mt-4 font-sans text-display font-bold leading-[1.1] tracking-tight text-text-primary"
        >
          <span className="block">Curious by nature.</span>
          <span className="block">
            <span className="text-primary">Engineer</span> by mindset.
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="mt-6 max-w-[60ch] font-sans text-body-lg text-pretty text-text-secondary"
        >
          Building products, designing systems, and exploring technology.
        </p>

        <div ref={resumeRef} className="mt-6">
          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-1.5 rounded-sm font-sans text-body-lg font-medium text-text-primary underline decoration-border-strong decoration-1 underline-offset-4 transition-colors duration-200 ease-out hover:text-primary hover:decoration-primary focus-visible:text-primary focus-visible:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <span>Resume</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-x-0 motion-reduce:group-focus-visible:translate-y-0"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
