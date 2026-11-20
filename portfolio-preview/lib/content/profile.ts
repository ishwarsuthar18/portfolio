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
  "linkedinUrl": "",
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
    "text": "I'm Ishwar, a B.Tech Bioengineering student at IIT Jodhpur (2024–2028), exploring machine learning for biological data, language and scientific computing.",
    "strong": [
      "B.Tech Bioengineering",
      "IIT Jodhpur"
    ]
  },
  {
    "text": "I work with React, Node.js, Express.js and MongoDB for web development, and Python, TensorFlow and Scikit-learn to prepare data, train models and evaluate predictions.",
    "strong": [
      "React, Node.js, Express.js and MongoDB",
      "Python, TensorFlow and Scikit-learn"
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
