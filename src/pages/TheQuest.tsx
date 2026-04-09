import { useState, useEffect, useCallback } from "react"
import { Sidebar } from "lucide-react"
import TableOfContents from "@/components/TableOfContents"
import DocumentHeader from "@/components/DocumentHeader"
import PartOne from "@/components/sections/PartOne"
import PartTwo from "@/components/sections/PartTwo"
import PartThree from "@/components/sections/PartThree"
import PartFour from "@/components/sections/PartFour"
import PartFive from "@/components/sections/PartFive"
import PartSix from "@/components/sections/PartSix"
import PartSeven from "@/components/sections/PartSeven"
import PartEight from "@/components/sections/PartEight"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("introduction")
  const [isTocOpen, setIsTocOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  const handleScroll = useCallback(() => {
    const el = document.documentElement
    const scrolled = el.scrollTop
    const total = el.scrollHeight - el.clientHeight
    setScrollProgress(total > 0 ? (scrolled / total) * 100 : 0)
  }, [])

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let best: { id: string; top: number } | null = null
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const top = entry.boundingClientRect.top
            if (!best || top < best.top) {
              best = { id: entry.target.id, top }
            }
          }
        })
        if (best) {
          setActiveSection((best as { id: string; top: number }).id)
        }
      },
      { threshold: 0.15, rootMargin: "-80px 0px -40% 0px" },
    )

    const sections = document.querySelectorAll("[data-section]")
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-background text-slate-100">
      <Navbar />
      <div
        className="fixed top-0 left-0 h-0.5 bg-amber-500 z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />
      <div>
        <TableOfContents
          activeSection={activeSection}
          isOpen={isTocOpen}
          onClose={() => setIsTocOpen(false)}
        />

        <div className="lg:ml-72">
          <div className="sticky top-14 z-20 bg-slate-950/90 backdrop-blur-sm border-b border-slate-800 px-4 py-3 flex items-center gap-3 lg:hidden">
            <button
              onClick={() => setIsTocOpen(true)}
              className="flex items-center gap-2 text-amber-500 hover:text-slate-200 transition-colors"
              aria-label="Open table of contents"
            >
              <Sidebar className="w-5 h-5" />
              <span className="text-sm font-medium">Contents</span>
            </button>
          </div>

          <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 pb-24">
            <DocumentHeader />
            <div className="space-y-2">
              <PartOne />
              <PartTwo />
              <PartThree />
              <PartFour />
              <PartFive />
              <PartSix />
              <PartSeven />
              <PartEight />
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
