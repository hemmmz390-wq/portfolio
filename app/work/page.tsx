import type { Metadata } from "next";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ProjectIndexGroups } from "@/components/projects/ProjectIndexGroups";
import { PortfolioModes } from "@/components/projects/PortfolioModes";
import { PageTransition } from "@/components/layout/PageTransition";
import { getProjectGroups, getProjectsByDiscipline } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Web Projects",
  description: "Websites, web apps, and digital products by Elbert Alwi.",
};

export default function WorkPage() {
  const projects = getProjectsByDiscipline("web");

  return (
    <PageTransition>
      <main className="px-6 pb-28 pt-36 tablet:px-10 tablet:pt-48">
        <h1 className="mb-8 font-display text-[clamp(3rem,10vw,9rem)] uppercase leading-[0.9] tracking-tight">
          Web Projects
        </h1>
        <PortfolioModes active="web" />
        <section id="web" className="mt-20 scroll-mt-28">
          <SectionHeading eyebrow="Websites & Web Apps" title="Selected Projects" className="mb-10" />
          {projects.length > 0 ? (
            <>
              <ProjectGrid projects={projects} />
              <div className="mt-16">
                <ProjectIndexGroups groups={getProjectGroups(projects)} />
              </div>
            </>
          ) : (
            <p className="text-muted">Web projects coming soon.</p>
          )}
        </section>
      </main>
    </PageTransition>
  );
}
