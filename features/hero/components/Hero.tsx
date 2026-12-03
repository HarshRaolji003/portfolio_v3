import { HeroContent } from "./HeroContent";

/**
 * Hero section introducing Harsh Raolji with GSAP-typed role and entrance timeline.
 */
export function Hero() {
  const resumeHref = process.env.RESUME_URL || "/resume.pdf";

  return <HeroContent resumeHref={resumeHref} />;
}
