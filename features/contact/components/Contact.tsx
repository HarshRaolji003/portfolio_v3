"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CONTACT_EMAIL } from "../data";
import { ContactForm } from "./ContactForm";
import { SocialLinks } from "./SocialLinks";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Contact section with SplitText heading line reveal via GSAP ScrollTrigger.
 */
export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      const headingEl = headingRef.current;
      if (!sectionEl || !headingEl) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(headingEl, {
          type: "lines",
          mask: "lines",
          aria: "auto",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 75%",
            once: true,
          },
        });

        tl.from(split.lines, {
          yPercent: 100,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
        });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          split.revert();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="pt-8 pb-(--section-y) focus:outline-none md:pt-10"
    >
      <div className="mx-auto w-full max-w-(--container-max) px-5 md:px-8">
        {/* Eyebrow */}
        <p className="font-mono text-small uppercase tracking-[0.14em] text-text-secondary">
          Get in touch
        </p>

        {/* Heading */}
        <h2
          ref={headingRef}
          id="contact-heading"
          className="mt-3 font-sans text-display font-bold leading-[1.1] tracking-tight text-text-primary"
        >
          Tell me about the role and the part of the system that worries you.
        </h2>

        {/* Two-column layout: body/social links + form */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:mt-12 md:grid-cols-5 md:gap-12">
          <div className="flex flex-col gap-8 md:col-span-2">
            <p className="font-sans text-body-lg text-text-secondary">
              I&apos;m open to full-stack and AI-integrated product work. I read
              everything and usually reply within a day. Prefer email?{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-text-primary underline decoration-primary decoration-1 underline-offset-4 transition-colors duration-200 hover:text-primary focus-visible:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <SocialLinks />
          </div>
          <div className="md:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
