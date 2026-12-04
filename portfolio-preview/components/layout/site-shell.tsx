import { SketchSectionNav } from "@/components/layout/sketch-section-nav"
import Link from "next/link"

import { Footer } from "@/components/layout/footer"
import { profile } from "@/lib/content/profile"
import { sectionIds } from "@/lib/content/site"

const sections: [string, string][] = [
  ["Home", "home"],
  ["About", sectionIds.about],
  ["Skills", sectionIds.stack],
  ["Projects", sectionIds.projects],
  ["Achievements", sectionIds.achievements],
  ["Experience & Leadership", sectionIds.experience],
  ["Connect", sectionIds.connect],
]

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="sketch-site">
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <aside className="sketch-sidebar">
        <Link href="/#home" className="sketch-monogram" aria-label="Ishwar Suthar home">IS</Link>
        <SketchSectionNav sections={sections} />
      </aside>
      <div className="sketch-content">
        <header className="sketch-topbar">
          <Link href="/#home">{profile.name}</Link>
          <nav aria-label="Main navigation">
            <Link href="/projects">Projects</Link>
            <Link href="/contact" className="sketch-button sketch-button-small">Contact Me</Link>
          </nav>
        </header>
        <div id="main">
          {children}
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default SiteShell
