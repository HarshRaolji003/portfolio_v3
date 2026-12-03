"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { SOCIAL_LINKS } from "../data";
import { GitHubIcon, GitLabIcon, LinkedInIcon } from "./SocialIcons";

gsap.registerPlugin(useGSAP);

const ICON_MAP = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  gitlab: GitLabIcon,
} as const;

/**
 * Vertical list of social profile links with editorial GSAP hover animations
 * (row nudge, coral border wipe, and ArrowUpRight clockwise rotation to right arrow).
 */
export function SocialLinks() {
  const listRef = useRef<HTMLUListElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const listEl = listRef.current;
      if (!listEl || !contextSafe) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover)",
        () => {
          const links = gsap.utils.toArray<HTMLAnchorElement>(
            "[data-social-link]",
            listEl,
          );
          const cleanups: Array<() => void> = [];

          links.forEach((link) => {
            const lead = link.querySelector<HTMLElement>("[data-social-lead]");
            const line = link.querySelector<HTMLElement>("[data-social-line]");
            const arrow = link.querySelector<SVGSVGElement>(
              "[data-social-arrow]",
            );

            const onEnter = contextSafe(() => {
              if (lead) {
                gsap.to(lead, {
                  x: 6,
                  duration: 0.25,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              }
              if (line) {
                gsap.to(line, {
                  scaleX: 1,
                  duration: 0.3,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              }
              if (arrow) {
                gsap.to(arrow, {
                  rotation: 45,
                  duration: 0.25,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              }
            });

            const onLeave = contextSafe(() => {
              if (lead) {
                gsap.to(lead, {
                  x: 0,
                  duration: 0.22,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              }
              if (line) {
                gsap.to(line, {
                  scaleX: 0,
                  duration: 0.22,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              }
              if (arrow) {
                gsap.to(arrow, {
                  rotation: 0,
                  duration: 0.22,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              }
            });

            link.addEventListener("mouseenter", onEnter);
            link.addEventListener("mouseleave", onLeave);

            cleanups.push(() => {
              link.removeEventListener("mouseenter", onEnter);
              link.removeEventListener("mouseleave", onLeave);
            });
          });

          return () => {
            cleanups.forEach((fn) => fn());
          };
        },
      );

      return () => mm.revert();
    },
    { scope: listRef },
  );

  return (
    <ul ref={listRef} role="list" className="divide-y divide-border-subtle">
      {SOCIAL_LINKS.map(({ label, href, icon }) => {
        const Icon = ICON_MAP[icon];
        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              data-social-link
              className="group relative flex min-h-11 items-center gap-3 py-3 text-text-primary transition-colors duration-200 ease-out hover:text-primary focus-visible:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <span
                data-social-lead
                className="flex items-center gap-3 will-change-transform"
              >
                <Icon className="size-5 shrink-0" />
                <span>{label}</span>
              </span>
              <span className="sr-only">(opens in new tab)</span>
              <ArrowUpRight
                data-social-arrow
                aria-hidden="true"
                className="ml-auto size-4 shrink-0 will-change-transform"
              />
              <span
                data-social-line
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-primary"
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
