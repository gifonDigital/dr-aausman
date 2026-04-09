import { useState, useEffect } from "react"
import { ChevronDown, ChevronRight, X, BookOpen } from "lucide-react"
import { tocData, TocPart } from "../data/tocData"

interface TableOfContentsProps {
  activeSection: string
  isOpen: boolean
  onClose: () => void
}

interface TocPartItemProps {
  part: TocPart
  activeSection: string
  isInitiallyOpen: boolean
}

const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}

const TocPartItem = ({
  part,
  activeSection,
  isInitiallyOpen,
}: TocPartItemProps) => {
  const isPartActive =
    activeSection === part.id ||
    part.sections.some((s) => s.id === activeSection)
  const [isOpen, setIsOpen] = useState(isInitiallyOpen || isPartActive)

  useEffect(() => {
    if (isPartActive) setIsOpen(true)
  }, [isPartActive])

  return (
    <div className="mb-1">
      <button
        onClick={() => {
          setIsOpen((v) => !v)
          scrollToSection(part.id)
        }}
        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all duration-200 group ${
          isPartActive
            ? "bg-amber-500/10 text-amber-400"
            : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`text-xs font-bold uppercase tracking-wider shrink-0 ${
              isPartActive
                ? "text-amber-500"
                : "text-slate-500 group-hover:text-slate-400"
            }`}
          >
            {part.partNumber}
          </span>
          <span className="text-sm font-medium truncate">{part.title}</span>
        </div>
        {part.sections.length > 0 && (
          <span className="shrink-0 ml-2">
            {isOpen ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
          </span>
        )}
      </button>

      {isOpen && part.sections.length > 0 && (
        <div className="ml-3 mt-0.5 border-l border-slate-800 pl-3 pb-1 space-y-0.5">
          {part.sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`w-full text-left px-2 py-1.5 rounded text-xs transition-all duration-150 ${
                activeSection === section.id
                  ? "text-amber-400 bg-amber-500/10 font-medium"
                  : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/40"
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function TableOfContents({
  activeSection,
  isOpen,
  onClose,
}: TableOfContentsProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-16 left-0 bottom-0 w-72 bg-secondary/50 border-r border-slate-800 z-40 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-5 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-bold text-slate-200 uppercase tracking-widest">
              Contents
            </span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-slate-500 hover:text-slate-300 transition-colors p-1 rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5 custom-scrollbar">
          {tocData.map((part, index) => (
            <TocPartItem
              key={part.id}
              part={part}
              activeSection={activeSection}
              isInitiallyOpen={index === 0}
            />
          ))}
        </nav>
      </aside>
    </>
  )
}
