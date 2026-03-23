"use client"

import { Palette, ChevronDown, Check } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { useTheme, type ThemeType } from "@/context/theme-context"
import { cn } from "@/lib/utils"

const themes: { value: ThemeType; label: string; color: string }[] = [
  { value: "cyan", label: "Cyan Blue", color: "bg-cyan-500" },
  { value: "green", label: "Fresh Green", color: "bg-green-500" },
  { value: "yellow", label: "Sunny Yellow", color: "bg-yellow-500" },
]

interface ThemeSwitcherProps {
  scrolled?: boolean
  isHomePage?: boolean
}

export function ThemeSwitcher({ scrolled = false, isHomePage = false }: ThemeSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const currentTheme = themes.find(t => t.value === theme) || themes[0]

  const getButtonStyle = () => {
    if (scrolled) return "bg-muted/50 hover:bg-muted text-foreground"
    if (isHomePage) return "bg-white/10 text-white hover:bg-white/20"
    return "bg-muted/50 hover:bg-muted text-foreground"
  }

  if (!mounted) {
    return <div className="w-[100px] h-9 bg-muted rounded-full animate-pulse" />
  }

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-full transition-all",
          getButtonStyle()
        )}
      >
        <Palette className="h-4 w-4" />
        <span className="hidden sm:inline text-sm font-medium">{currentTheme.label}</span>
        <ChevronDown className={cn("h-3 w-3 transition-transform", isOpen && "rotate-180")} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-0 mt-2 w-44 rounded-xl bg-card border border-border shadow-lg overflow-hidden z-50"
          >
            {themes.map((t) => (
              <button
                key={t.value}
                onClick={() => {
                  setTheme(t.value)
                  setIsOpen(false)
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-muted transition-colors",
                  theme === t.value && "bg-muted"
                )}
              >
                <span className={cn("h-4 w-4 rounded-full", t.color)} />
                <span className="flex-1 text-left">{t.label}</span>
                {theme === t.value && <Check className="h-4 w-4" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}