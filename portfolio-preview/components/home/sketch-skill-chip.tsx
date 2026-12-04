"use client"

import { useState, type ReactNode } from "react"

export function SketchSkillChip({ children, palette }: { children: ReactNode; palette: number }) {
  const [selected, setSelected] = useState(false)

  return (
    <button
      type="button"
      className="sketch-skill-chip"
      data-palette={palette}
      aria-pressed={selected}
      onClick={() => setSelected((previous) => !previous)}
    >
      {children}
    </button>
  )
}
