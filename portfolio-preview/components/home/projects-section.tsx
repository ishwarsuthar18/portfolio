import Link from "next/link"
import { MoveRight } from "lucide-react"

import { SectionHeading } from "@/components/layout/section-heading"
import { RuledRow } from "@/components/layout/rules"
import { ProjectGrid } from "@/components/projects/project-grid"
import { projects } from "@/lib/content/projects"
import { sectionIds } from "@/lib/content/site"

export function ProjectsSection() {
  return (
    <section aria-labelledby={sectionIds.projects}>
      <SectionHeading id={sectionIds.projects}>Projects</SectionHeading>
      {/* Two here; the rest live behind "See all projects". */}
      <ProjectGrid projects={projects.slice(0, 2)} />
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
