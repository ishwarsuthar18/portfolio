export type Project = {
  slug: string
  title: string
  subheading?: string
  description: string
  image: string
  /** Optional clip played on hover, with `image` as the poster frame. */
  video?: string
  links: { website?: string; github?: string }
  technologies: string[]
  status?: "live" | "building"
}

// Add only verified project URLs.
export const projects: Project[] = [
  {
    slug: "aether",
    title: "Aether",
    subheading: "Browser-based terminal access",
    description: "A peer-to-peer terminal sharing tool that connects a Node.js CLI to a React viewer over WebRTC. Pair a Windows or Linux terminal with the browser using a six-digit code.",
    image: "/project-images/aether.png",
    links: {
      website: "https://my-aether-theta.vercel.app/",
      github: "https://github.com/ishwarsuthar18/my-aether",
    },
    technologies: ["Node.js", "TypeScript", "WebRTC", "React"],
    status: "live",
  },
  {
    slug: "cmdora",
    title: "NLCE",
    subheading: "LLM-assisted developer CLI",
    description: "A Python CLI that uses Google Gemini to turn natural-language requests into structured execution plans. It validates plans with Pydantic and supports dry runs, approval prompts and local execution history.",
    image: "/project-images/nlce.png",
    links: {
      website: "https://nlce-web.vercel.app/",
      github: "https://github.com/ishwarsuthar18/NLCE",
    },
    status: "live",
    technologies: ["Python", "Google Gemini API", "Pydantic", "SQLite", "pytest"],
  },
  {
    slug: "warddesk",
    title: "WardDesk",
    subheading: "Hospital information management system (HIMS)",
    description: "A hospital operations demo that connects patient registration, appointments, bed allocation, billing and discharge. Explore the workflow as a guest using fictional patient records.",
    image: "/project-images/warddesk.png",
    links: {
      website: "https://warddesk-ishwarsuthar18.vercel.app/",
      github: "https://github.com/ishwarsuthar18/HIMS",
    },
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "React", "Tailwind CSS"],
    status: "live",
  },
  {
    "slug": "genomic-alteration-prediction",
    "title": "Genomic Alteration Prediction",
    "subheading": "Histopathology report analysis",
    "description": "A machine learning pipeline that predicts tumor genomic alterations from histopathology reports. Matched clinical records with TCGA mutation data and trained models on features from pathology reports.",
    "image": "/project-images/genomic-alteration-prediction.png",
    "links": {},
    "technologies": [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "TensorFlow"
    ]
  },
  {
    "slug": "twitter-sentiment-analysis",
    "title": "Twitter Sentiment Analysis",
    "subheading": "Deep learning for tweet sentiment",
    "description": "A positive and negative tweet classifier built with a Simple RNN. Prepared text through tokenization, padding and word embeddings, then evaluated the TensorFlow and Keras model with accuracy and validation metrics.",
    "image": "/project-images/twitter-sentiment-analysis.png",
    "links": {},
    "technologies": [
      "Python",
      "TensorFlow",
      "Keras",
      "NLP",
      "RNN"
    ]
  },
  {
    "slug": "neural-ode-solver",
    "title": "Neural ODE Solver",
    "subheading": "Neural networks for differential equations",
    "description": "A feedforward neural network that approximates solutions to ordinary differential equations. Used automatic differentiation and minimized equation residuals, then compared predictions with analytical and numerical solutions.",
    "image": "/project-images/neural-ode-solver.png",
    "links": {},
    "technologies": [
      "Python",
      "TensorFlow",
      "NumPy",
      "SciPy"
    ]
  }
]
