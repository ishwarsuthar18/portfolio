"use client"

import { FileText } from "lucide-react"
import { useState } from "react"

import { contactButtonClass } from "@/lib/button-styles"

export function ResumeButton() {
  const [showError, setShowError] = useState(false)

  return (
    <div className="flex w-full min-w-0 flex-col gap-1.5">
      <button type="button" className={contactButtonClass} onClick={() => setShowError(true)}>
        <FileText className="size-3.5 shrink-0" aria-hidden="true" />
        Résumé
      </button>
      <span role="status" className="text-muted-foreground text-xs">
        {showError ? "Something went wrong." : null}
      </span>
    </div>
  )
}
