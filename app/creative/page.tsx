import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { PortfolioModes } from "@/components/projects/PortfolioModes";
import { PhotographyShowcase } from "@/components/photography/PhotographyShowcase";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { PageTransition } from "@/components/layout/PageTransition";
import { getProjectsByDiscipline } from "@/lib/content/projects";
import { photographs } from "@/lib/content/photography";
import styles from "./creative.module.css";

export const metadata: Metadata = {
  title: "Creative",
  description: "Photography, poster design, and social media work by Elbert Alwi.",
};

const sections = [
  { id: "photography", label: "Photography" },
  { id: "posters", label: "Posters" },
  { id: "social-media", label: "Social Media" },
];

export default function CreativePage() {
  const socialProjects = getProjectsByDiscipline("content");
  const heroPhoto = photographs.find((photo) => photo.award) ?? photographs[0];

  return (
    <PageTransition>
      <main className={`${styles.page} px-6 pb-28 pt-32 tablet:px-10 tablet:pt-40`}>
        <header className={styles.hero}>
          {heroPhoto && (
            <Image
              src={heroPhoto.src}
              alt=""
              fill
              preload
              sizes="100vw"
              className={styles.heroImage}
            />
          )}
          <div className={styles.heroCopy}>
            <h1 className={styles.title}>
              Creative
              <span className={styles.glitch} aria-hidden="true">Creative</span>
            </h1>
            <p className={styles.caption}>Photography, posters &amp; social media</p>
          </div>
        </header>

        <div className="mt-10">
          <PortfolioModes active="creative" />
        </div>
        <nav aria-label="Creative sections" className={`${styles.directory} mt-8`}>
          {sections.map((section) => (
            <Link key={section.id} href={`#${section.id}`}>
              {section.label}
            </Link>
          ))}
        </nav>

        <section id="photography" className={`${styles.panel} mt-20 scroll-mt-28`}>
          <SectionHeading eyebrow="Selected Frames" title="Photography" className="mb-10" />
          <PhotographyShowcase photographs={photographs} />
        </section>

        <section id="posters" className={`${styles.panel} ${styles.posters} mt-24 scroll-mt-28`}>
          <SectionHeading eyebrow="Graphic Design" title="Posters" className="mb-5" />
          <p className="text-muted">Poster work coming soon.</p>
        </section>

        <section id="social-media" className={`${styles.panel} ${styles.social} mt-24 scroll-mt-28`}>
          <SectionHeading eyebrow="Video & Content Creation" title="Social Media" className="mb-10" />
          <ProjectGrid projects={socialProjects} />
        </section>
      </main>
    </PageTransition>
  );
}
