import { achievements } from "@/lib/content/milestones"
import { education, profile, socialLinks } from "@/lib/content/profile"
import { siteUrl, socialPreviewDescription } from "@/lib/content/site"
import { stack } from "@/lib/content/stack"

export default function StructuredData() {
  const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    alternateName: profile.handle,
    description: socialPreviewDescription,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    sameAs: socialLinks.filter((link) => ["github", "linkedin", "x"].includes(link.icon) && link.href).map((link) => link.href),
    affiliation: { "@type": "CollegeOrUniversity", name: education[0].institution },
    knowsAbout: stack.flatMap((category) => category.skills.map((skill) => skill.title)),
    // A programming milestone is an accomplishment, not a fabricated award.
    subjectOf: achievements.map((item) => ({ "@type": "CreativeWork", name: item.title, description: item.description })),
  }
  const graph = {
    "@context": "https://schema.org",
    "@graph": [person, {
      "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl,
      name: `${profile.name} Portfolio`, description: socialPreviewDescription,
      publisher: { "@id": `${siteUrl}/#person` },
    }],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
}
