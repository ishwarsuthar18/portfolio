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
    "slug": "genomic-alteration-prediction",
    "title": "Genomic Alteration Prediction",
    "subheading": "Histopathology report analysis",
    "description": "An AI pipeline for predicting genomic alterations from histopathology reports. Aligned TCGA mutation and clinical datasets, engineered features and trained models to explore applications in precision medicine.",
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
