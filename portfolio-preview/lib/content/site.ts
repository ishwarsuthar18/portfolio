import { profile } from "./profile"
import portfolioWebPreview from "@/public/portfolio-web-preview.png"

// Set the canonical origin before deployment. Localhost is deliberately not a fake domain.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "")

export const socialPreviewTitle = "Ishwar Suthar | Developer & AI/ML Enthusiast"
export const socialPreviewDescription =
  "Ishwar Suthar is a Bioengineering student at IIT Jodhpur working with web development and machine learning, from genomic prediction to scientific computing."
export const socialPreviewImage = {
  // Next.js includes a content hash in the URL so image updates get a fresh cache key.
  url: `${siteUrl}${portfolioWebPreview.src}`,
  width: portfolioWebPreview.width,
  height: portfolioWebPreview.height,
  alt: "Ishwar Suthar — developer, AI/ML enthusiast and IIT Jodhpur student",
}

export const navLinks = [
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
]

/** In-page anchors, kept in one place so the nav and the sections agree. */
export const sectionIds = {
  about: "about",
  connect: "connect",
  experience: "experience",
  projects: "projects",
  stack: "stack",
  activity: "activity",
  achievements: "achievements",
  contact: "contact",
} as const

export const skillsVenn = {
  image: profile.avatar,
  skills: {
    top: "Machine Learning",
    left: "Web Development",
    right: "Bioengineering",
    bottom: "Algorithms &\nProblem Solving",
  },
}

export const footer = {
  text: "Portfolio of",
  developer: profile.name,
  href: profile.githubUrl,
  note: "Learning by building.",
}
