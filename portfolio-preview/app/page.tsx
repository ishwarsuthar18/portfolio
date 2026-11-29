import { HatchRule } from "@/components/layout/rules"
import { InteractiveDots } from "@/components/home/interactive-dots"
import { Hero } from "@/components/home/hero"
import { About } from "@/components/home/about"
import { Connect } from "@/components/home/connect"
import { ExperienceSection } from "@/components/home/experience"
import { GitHubActivity } from "@/components/home/github-activity"

export default function HomePage() {
  return (
    <main>
      <InteractiveDots className="screen-line-bottom h-24 w-full sm:h-32" />
      <Hero />

      <HatchRule />
      <About />

      <HatchRule />
      <Connect />

      <HatchRule />
      <ExperienceSection />

      <HatchRule />
      <GitHubActivity />
    </main>
  )
}
