"use client"

import React, { createContext, useContext, useEffect, useState } from "react"

export type ThemeType = "cyan" | "green" | "yellow"

interface ThemeContextType {
  theme: ThemeType
  setTheme: (theme: ThemeType) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const themes: Record<ThemeType, string> = {
  cyan: "theme-cyan",
  green: "theme-green",
  yellow: "theme-yellow",
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeType>("cyan")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem("polyclinic-theme") as ThemeType
    if (savedTheme && themes[savedTheme]) {
      setTheme(savedTheme)
      applyTheme(savedTheme)
    } else {
      applyTheme("cyan")
    }
  }, [])

  const applyTheme = (newTheme: ThemeType) => {
    if (typeof window !== 'undefined') {
      const root = document.documentElement
      root.classList.remove("theme-cyan", "theme-green", "theme-yellow")
      root.classList.add(themes[newTheme])
      localStorage.setItem("polyclinic-theme", newTheme)
    }
  }

  const handleThemeChange = (newTheme: ThemeType) => {
    setTheme(newTheme)
    applyTheme(newTheme)
  }

  if (!mounted) {
    return <>{children}</>
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme: handleThemeChange }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    // Return default theme instead of throwing error
    return { theme: "cyan" as ThemeType, setTheme: () => {} }
  }
  return context
}