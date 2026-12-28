import Link from "next/link"
import { MoveRight } from "lucide-react"

import { SectionHeading } from "@/components/layout/section-heading"
import { RuledRow } from "@/components/layout/rules"
import { ProjectCard } from "@/components/projects/project-card"
import { projects } from "@/lib/content/projects"
import { sectionIds } from "@/lib/content/site"

export function ProjectsSection() {
  return (
    <section aria-labelledby={sectionIds.projects}>
      <SectionHeading id={sectionIds.projects}>Projects</SectionHeading>
      <div className="divide-border grid grid-cols-1 divide-y lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {projects.slice(0, 3).map((project) => (
          <div key={project.slug} className="flex min-w-0 flex-col p-4">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
      <RuledRow className="mt-1">
        <Link href="/projects" className="sketch-button sketch-button-small">
          See all projects
          <MoveRight size={17} aria-hidden />
        </Link>
      </RuledRow>
    </section>
  )
}

export default ProjectsSection
