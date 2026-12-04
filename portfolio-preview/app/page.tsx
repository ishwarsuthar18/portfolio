import { CrescentObject } from "@/components/home/crescent-object"
import Link from "next/link"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"

import { Achievements } from "@/components/home/milestones"
import { Connect } from "@/components/home/connect"
import { ExperienceSection } from "@/components/home/experience"
import { ProjectsSection } from "@/components/home/projects-section"
import { Stack } from "@/components/home/stack"
import { profile } from "@/lib/content/profile"

export default function HomePage() {
  return (
    <main id="home" className="sketch-home">
      <section className="sketch-hero" aria-labelledby="intro-title">
        <CrescentObject />
        <div className="sketch-intro">
          <p className="sketch-greeting">Hey, I’m Ishwar.</p>
          <h1 id="intro-title">Full-stack developer<span>.</span></h1>
          <p>I’m a B.Tech student at IIT Jodhpur. I build developer tools, web applications, and experiments with generative AI.</p>
          <div className="sketch-actions">
            <Link href="/#projects" className="sketch-button">View projects <ArrowDownRight size={17} aria-hidden="true" /></Link>
            <Link href="/contact" className="sketch-text-link">Contact me <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="sketch-about" aria-labelledby="about">
        <h2 id="about">About</h2>
        <div>
          <p>I study Bioengineering at IIT Jodhpur and work across full-stack development and machine learning. I’m interested in making developer tools easier to use, from sharing a terminal in the browser with Aether to turning plain-English requests into structured plans with Cmdora.</p>
          <p>I also apply machine learning to biological data. My genomics project uses features from histopathology reports to predict tumor mutation status.</p>
        </div>
      </section>
      <Stack />
      <ProjectsSection />
      <Achievements />
      <ExperienceSection />
      <Connect />
      <div className="sketch-resume"><a href={profile.resumeUrl}>Download résumé <ArrowUpRight size={16} aria-hidden="true" /></a></div>
    </main>
  )
}
