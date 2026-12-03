import { ArrowUpRight } from "lucide-react";
import { HeroTypedRole } from "./HeroTypedRole";

/**
 * Hero section introducing Harsh Raolji with GSAP-typed role and CSS-only link interaction.
 */
export function Hero() {
  const resumeHref = process.env.RESUME_URL;

  return (
    <section className="pt-12 pb-(--section-y) md:pt-20">
      <div className="mx-auto w-full max-w-(--container-max) px-5 md:px-8">
        <p className="min-h-8 font-sans text-body-lg leading-8 text-text-secondary">
          Hi, I&apos;m <HeroTypedRole />
        </p>

        <h1 className="mt-4 font-sans text-[clamp(1.85rem,4.4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-text-primary">
          <span className="block">Engineer at heart, </span>
          <span className="block">
            building <span className="text-primary">software</span> and
          </span>
          <span className="block md:whitespace-nowrap">
            exploring how <span className="text-primary">systems</span> come
            together.
          </span>
        </h1>

        <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-pretty text-text-secondary">
          I enjoy building software with modern technologies and understanding
          the systems behind it. I&apos;m particularly interested in backend
          engineering, system design, cloud infrastructure, and exploring the
          possibilities of AI.
        </p>

        <div className="mt-6">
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
