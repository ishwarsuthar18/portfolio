export type Experience = {
  id: string
  company: string
  role: string
  location: string
  description: string
  period?: { start: string; end?: string }
  logo?: string
  website?: string
  isCurrent?: boolean
}
// Campus responsibilities, not employment. Dates were not supplied.
export const experiences: Experience[] = [
  {
    "id": "varchas-football",
    "logo": "/leadership/varchas.png",
    "company": "Varchas · Football",
    "role": "Assistant Head",
    "location": "IIT Jodhpur",
    "description": "Coordinated football tournament operations, managed volunteers and supported smooth event execution."
  },
  {
    "id": "prometeo-robowars",
    "logo": "/leadership/prometeo.png",
    "company": "Prometeo · Robowars",
    "role": "Assistant Head",
    "location": "IIT Jodhpur",
    "description": "Managed competition logistics and coordinated participants and volunteers for Robowars."
  },
  {
    "id": "ignus-publicity",
    "logo": "/leadership/ignus.png",
    "company": "Ignus · Publicity Team",
    "role": "Volunteer",
    "location": "IIT Jodhpur",
    "description": "Supported publicity operations for IIT Jodhpur's annual cultural festival."
  }
]
