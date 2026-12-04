export type StackCategory = { id: string; category: string; skills: { title: string; icon: string }[] }
export const stack: StackCategory[] = [
  {
    "id": "01",
    "category": "Languages",
    "skills": [
      {
        "title": "C",
        "icon": "c"
      },
      {
        "title": "C++",
        "icon": "cplusplus"
      },
      {
        "title": "Python",
        "icon": "python"
      },
      {
        "title": "JavaScript",
        "icon": "javascript"
      },
      {
        "title": "TypeScript",
        "icon": "typescript"
      }
    ]
  },
  {
    "id": "02",
    "category": "Frontend",
    "skills": [
      {
        "title": "React.js",
        "icon": "react"
      },
      {
        "title": "shadcn/ui",
        "icon": "shadcnui"
      },
      {
        "title": "Tailwind CSS",
        "icon": "tailwindcss"
      },
      {
        "title": "HTML",
        "icon": "html5"
      },
      {
        "title": "CSS",
        "icon": "css"
      }
    ]
  },
  {
    "id": "03",
    "category": "Backend & Databases",
    "skills": [
      {
        "title": "Node.js",
        "icon": "nodedotjs"
      },
      {
        "title": "Express.js",
        "icon": "express"
      },
      {
        "title": "REST APIs",
        "icon": "generic-api"
      },
      {
        "title": "MongoDB",
        "icon": "mongodb"
      },
      {
        "title": "PostgreSQL",
        "icon": "postgresql"
      },
      {
        "title": "MySQL",
        "icon": "mysql"
      },
      {
        "title": "Redis",
        "icon": "redis"
      },
      {
        "title": "WebSockets",
        "icon": "generic-api"
      },
      {
        "title": "JWT Authentication",
        "icon": "jsonwebtokens"
      }
    ]
  },
  {
    "id": "04",
    "category": "AI & GenAI",
    "skills": [
      {
        "title": "OpenAI API",
        "icon": "generic-api"
      },
      {
        "title": "LangChain",
        "icon": "langchain"
      },
      {
        "title": "RAG Pipelines",
        "icon": "generic-api"
      },
      {
        "title": "Pinecone",
        "icon": "generic-sql"
      },
      {
        "title": "Prompt Engineering",
        "icon": "generic-editor"
      },
      {
        "title": "Hugging Face",
        "icon": "huggingface"
      }
    ]
  },
  {
    "id": "05",
    "category": "Machine Learning",
    "skills": [
      {
        "title": "NumPy",
        "icon": "numpy"
      },
      {
        "title": "Pandas",
        "icon": "pandas"
      },
      {
        "title": "Scikit-learn",
        "icon": "scikitlearn"
      },
      {
        "title": "TensorFlow",
        "icon": "tensorflow"
      },
      {
        "title": "Streamlit",
        "icon": "streamlit"
      },
      {
        "title": "Keras",
        "icon": "keras"
      },
      {
        "title": "SciPy",
        "icon": "scipy"
      }
    ]
  },
  {
    "id": "06",
    "category": "Tools & Methodologies",
    "skills": [
      {
        "title": "Git",
        "icon": "git"
      },
      {
        "title": "GitHub",
        "icon": "github"
      },
      {
        "title": "GitHub Actions (CI/CD)",
        "icon": "githubactions"
      },
      {
        "title": "Postman",
        "icon": "postman"
      },
      {
        "title": "Vercel",
        "icon": "vercel"
      },
      {
        "title": "Docker",
        "icon": "docker"
      }
    ]
  }
]
