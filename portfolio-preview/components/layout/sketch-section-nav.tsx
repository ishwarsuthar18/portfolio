"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export function SketchSectionNav({ sections }: { sections: [string, string][] }) {
  const pathname = usePathname()
  const [current, setCurrent] = useState("home")

  useEffect(() => {
    if (pathname !== "/") return

    let frame = 0
    const update = () => {
      frame = 0
      const headings = sections.flatMap(([, id]) => {
        const heading = document.getElementById(id)
        return heading ? [{ id, top: heading.getBoundingClientRect().top }] : []
      }).sort((a, b) => a.top - b.top)

      const readingLine = Math.max(112, window.innerHeight * 0.28)
      const reachedBottom = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const visible = headings.filter(({ top }) => top <= readingLine)
      setCurrent((reachedBottom ? headings.at(-1) : visible.at(-1))?.id ?? "home")
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    window.addEventListener("hashchange", schedule)
    const content = document.getElementById("main")
    const resize = new ResizeObserver(schedule)
    if (content) resize.observe(content)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      window.removeEventListener("hashchange", schedule)
      resize.disconnect()
    }
  }, [pathname, sections])

  const currentId = pathname === "/" ? current : pathname === "/projects" ? "projects" : pathname === "/contact" ? "connect" : undefined

  return (
    <nav aria-label="Portfolio sections">
      {sections.map(([label, id]) => (
        <Link href={`/#${id}`} key={id} aria-current={id === currentId ? "location" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  )
}
