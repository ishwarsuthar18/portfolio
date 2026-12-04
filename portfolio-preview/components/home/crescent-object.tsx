import type { CSSProperties } from "react"

const layers = Array.from({ length: 15 }, (_, index) => index - 7)

export function CrescentObject() {
  return (
    <div className="sketch-art crescent-stage">
      <div className="crescent-object" role="img" aria-label="Rotating silver crescent sculpture based on the supplied photograph">
        {layers.map((layer) => (
          <span
            key={layer}
            aria-hidden="true"
            className={`crescent-slice${layer === 7 ? " crescent-front" : ""}${layer === -7 ? " crescent-back" : ""}`}
            style={{ "--depth": `${layer * 1.2}px` } as CSSProperties}
          />
        ))}
      </div>
    </div>
  )
}
