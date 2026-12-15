import Link from "next/link";
import { Hero } from "@/components/hero/Hero";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { PortfolioModes } from "@/components/projects/PortfolioModes";
import { Marquee } from "@/components/marquee/Marquee";
import { Capabilities } from "@/components/capabilities/Capabilities";
import { ProcessSection } from "@/components/process/ProcessSection";
import { PageTransition } from "@/components/layout/PageTransition";
import { siteSettings } from "@/lib/content/site";
import { capabilities } from "@/lib/content/capabilities";
import { processSteps } from "@/lib/content/process";

export default function HomePage() {
  return (
    <PageTransition>
      <main>
        <Hero
          displayName="ELBERT"
          signature="Alwi"
          cjkName="莊秉洋"
          role={siteSettings.role}
          subheadline={siteSettings.heroSubheadline}
          intro="Web developer, photographer, and content creator building clean digital products."
          imageSrc="/images/hero-black-shirt.webp"
          imageAlt={`${siteSettings.name} portrait`}
        />

        <section className="px-6 pt-16 tablet:px-10" aria-labelledby="portfolio-heading">
          <h2 id="portfolio-heading" className="mb-6 font-display text-3xl uppercase">Portfolio</h2>
          <PortfolioModes />
        </section>

        <section className="px-6 py-28 tablet:px-10 tablet:py-40">
          <p className="mb-8 font-body text-[10px] uppercase tracking-[0.3em] text-muted">
            Introduction
          </p>
          <h2 className="max-w-4xl font-display text-3xl uppercase leading-[1.05] tracking-tight text-foreground tablet:text-5xl desktop:text-6xl">
            {siteSettings.introHeadline}
          </h2>
          <p className="mt-10 max-w-md font-body text-sm leading-relaxed text-muted tablet:ml-auto">
            {siteSettings.introParagraph}
          </p>
        </section>

        <section className="py-10">
          <Marquee items={capabilities.map((capability) => capability.title)} direction="left" />
          <Marquee
            items={["Elbert Alwi", "Web Developer", "Photographer", "Content Creator"]}
            direction="right"
            speed={36}
          />
        </section>

        <section className="px-6 py-28 tablet:px-10">
          <SectionHeading
            eyebrow="Method"
            title="Inside The Creative Process"
            className="mb-16"
          />
          <ProcessSection steps={processSteps} />
        </section>

        <section className="px-6 py-28 tablet:px-10">
          <SectionHeading eyebrow="What I Do" title="Capabilities" className="mb-14" />
          <Capabilities capabilities={capabilities} />
        </section>

        <section className="px-6 py-28 tablet:px-10 tablet:py-40">
          <p className="mb-8 font-body text-[10px] uppercase tracking-[0.3em] text-muted">
            Contact
          </p>
          <h2 className="font-display text-[clamp(2.25rem,14vw,3rem)] uppercase leading-[0.9] tracking-tight text-foreground tablet:text-8xl">
            Let&rsquo;s create
            <br />
            something
            <br />
            meaningful.
          </h2>
          <p className="mt-10 max-w-sm font-body text-sm leading-relaxed text-muted">
            Have a project, idea, or collaboration in mind? Let&rsquo;s talk.
          </p>
          <Link
            href="/contact"
            data-cursor-label="SAY HELLO"
            className="mt-10 inline-block border-b border-border pb-1 font-body text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:border-foreground"
          >
            Start a Project →
          </Link>
        </section>
      </main>
    </PageTransition>
  );
}
