// Empty optional URLs remain inactive until verified links are supplied.
export const profile = {
  "name": "Ishwar Suthar",
  "handle": "ishwarsuthar18",
  "wordmark": "ISHWAR",
  "title": "Developer & AI/ML Enthusiast",
  "roles": [
    "Full Stack Developer",
    "AI/ML Enthusiast",
    "Bioengineering Student"
  ],
  "meta": "IIT Jodhpur, IND",
  "location": "IIT Jodhpur, India",
  "timezone": "Asia/Kolkata",
  "avatar": "/avatar-initials.svg",
  "avatarPhoto": "/avatar-placeholder.svg",
  "avatarPhotoAlt": "Profile photo placeholder",
  "avatarSwitchLabel": "Show profile photo placeholder",
  "email": "ishwar.suthar024@gmail.com",
  "academicEmail": "b24bb1013@iitj.ac.in",
  "githubUrl": "https://github.com/ishwarsuthar18",
  "linkedinUrl": "https://www.linkedin.com/in/ishwar-suthar-4aa21a322",
  "resumeUrl": "/resume-ishwar.pdf",
  "contactUrl": "/contact",
  "availability": "Let's connect"
} as const

export const education = [
  {
    "institution": "Indian Institute of Technology Jodhpur",
    "degree": "B.Tech in Bioengineering",
    "period": "2024–2028"
  },
  {
    "institution": "RBSE Board",
    "degree": "Class XII",
    "period": "2023",
    "result": "95.60%"
  },
  {
    "institution": "RBSE Board",
    "degree": "Class X",
    "period": "2021",
    "result": "92.00%"
  }
] as const

export const bio: { text: string; strong?: string[] }[] = [
  {
    "text": "I'm Ishwar, a B.Tech Bioengineering student at IIT Jodhpur (2024–2028), building developer tools and applying machine learning to biological data.",
    "strong": [
      "B.Tech Bioengineering",
      "IIT Jodhpur"
    ]
  },
  {
    "text": "I use React and Node.js to build web tools like Aether, and Python to build command-line tools and train machine learning models.",
    "strong": [
      "React and Node.js",
      "Python"
    ]
  },
  {
    "text": "My coursework covers algorithms, machine learning, computer science and statistics. I completed RBSE Class XII in 2023 (95.60%) and Class X in 2021 (92.00%)."
  }
]

export type SocialLink = {
  name: string
  href?: string
  isExternal: boolean
  icon: "resume" | "mail" | "github" | "linkedin" | "x" | "send"
}
export const socialLinks: SocialLink[] = [
  { name: "Resume", href: profile.resumeUrl, isExternal: true, icon: "resume" },
  { name: "Contact", href: profile.contactUrl, isExternal: false, icon: "send" },
  { name: "GitHub", href: profile.githubUrl, isExternal: true, icon: "github" },
  { name: "LinkedIn", href: profile.linkedinUrl || undefined, isExternal: true, icon: "linkedin" },
  { name: "IIT Email", href: `mailto:${profile.academicEmail}`, isExternal: true, icon: "mail" },
  { name: "Email", href: `mailto:${profile.email}`, isExternal: true, icon: "mail" },
]
