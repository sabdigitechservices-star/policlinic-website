"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Stethoscope, Phone } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { ThemeSwitcher } from "../ui/ThemeSwitcher"
import siteData from "../../data/siteData.json"
import { cn } from "../../lib/utils"
import { useTheme } from "@/context/theme-context"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/specialists", label: "Specialists" },
  { href: "/contact", label: "Contact" },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { theme } = useTheme()

  // Check if current page is home page
  const isHomePage = pathname === "/"

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Get text color based on scroll state and page
  const getTextColor = () => {
    if (scrolled) return "text-foreground"
    if (isHomePage) return "text-white"
    return "text-foreground"
  }

  const getLinkColor = (isActive: boolean) => {
    if (scrolled) {
      return isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
    }
    // On home page with transparent background - all white
    if (isHomePage) {
      return isActive ? "text-white font-semibold" : "text-white/80 hover:text-white"
    }
    // On other pages with transparent background - dark text
    return isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
  }

  const getLogoTextColor = () => {
    if (scrolled) return "text-foreground"
    if (isHomePage) return "text-white"
    return "text-foreground"
  }

  const getTaglineColor = () => {
    if (scrolled) return "text-muted-foreground"
    if (isHomePage) return "text-white/70"
    return "text-muted-foreground"
  }

  const getButtonStyle = () => {
    if (scrolled) {
      return cn(
        "bg-gradient-to-r text-white shadow-md hover:shadow-lg",
        theme === "cyan" && "from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700",
        theme === "green" && "from-green-500 to-green-600 hover:from-green-600 hover:to-green-700",
        theme === "yellow" && "from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700"
      )
    }
    if (isHomePage) {
      return "bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:bg-white/30"
    }
    return cn(
      "bg-gradient-to-r text-white shadow-md hover:shadow-lg",
      theme === "cyan" && "from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700",
      theme === "green" && "from-green-500 to-green-600 hover:from-green-600 hover:to-green-700",
      theme === "yellow" && "from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700"
    )
  }

  const getMobileMenuBg = () => {
    if (scrolled) return ""
    if (isHomePage) return "bg-white/10 backdrop-blur-md"
    return "bg-white shadow-lg"
  }

  const getMobileLinkStyle = (isActive: boolean) => {
    if (scrolled) {
      return isActive 
        ? "bg-primary/10 text-primary"
        : "text-muted-foreground hover:bg-muted"
    }
    if (isHomePage) {
      return "text-white/90 hover:text-white hover:bg-white/10"
    }
    return isActive 
      ? "bg-primary/10 text-primary"
      : "text-muted-foreground hover:bg-muted"
  }

  const getMobilePhoneStyle = () => {
    if (scrolled) return "text-muted-foreground hover:bg-muted"
    if (isHomePage) return "text-white/80 hover:text-white hover:bg-white/10"
    return "text-muted-foreground hover:bg-muted"
  }

  const getMobileButtonStyle = () => {
    if (scrolled) {
      return cn(
        "text-white",
        "bg-gradient-to-r",
        theme === "cyan" && "from-cyan-500 to-cyan-600",
        theme === "green" && "from-green-500 to-green-600",
        theme === "yellow" && "from-yellow-500 to-yellow-600"
      )
    }
    if (isHomePage) {
      return "bg-white/20 backdrop-blur-sm text-white border border-white/30"
    }
    return cn(
      "text-white",
      "bg-gradient-to-r",
      theme === "cyan" && "from-cyan-500 to-cyan-600",
      theme === "green" && "from-green-500 to-green-600",
      theme === "yellow" && "from-yellow-500 to-yellow-600"
    )
  }

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500",
        scrolled 
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3" 
          : "bg-transparent py-5"
      )}
    >
      <nav className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* LEFT - Logo */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className={cn(
                "absolute inset-0 blur-md opacity-50 group-hover:opacity-100 transition-opacity rounded-xl",
                theme === "cyan" && "bg-cyan-500",
                theme === "green" && "bg-green-500",
                theme === "yellow" && "bg-yellow-500"
              )} />
              <div className={cn(
                "relative w-10 h-10 rounded-xl flex items-center justify-center",
                "bg-gradient-to-br",
                theme === "cyan" && "from-cyan-500 to-cyan-600",
                theme === "green" && "from-green-500 to-green-600",
                theme === "yellow" && "from-yellow-500 to-yellow-600"
              )}>
                <Stethoscope className="h-5 w-5 text-white" />
              </div>
            </motion.div>
            <div>
              <span className={cn(
                "text-lg font-bold tracking-tight transition-colors",
                getLogoTextColor()
              )}>
                {siteData.clinicName}
              </span>
              <p className={cn(
                "text-xs transition-colors -mt-0.5",
                getTaglineColor()
              )}>
                {siteData.tagline}
              </p>
            </div>
          </Link>

          {/* CENTER - Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-5 py-2 text-sm font-medium rounded-full transition-all",
                  "hover:bg-white/10",
                  getLinkColor(pathname === link.href)
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.span
                    layoutId="activeNav"
                    className={cn(
                      "absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full",
                      scrolled 
                        ? (theme === "cyan" && "bg-cyan-500") ||
                          (theme === "green" && "bg-green-500") ||
                          (theme === "yellow" && "bg-yellow-500")
                        : isHomePage 
                          ? "bg-white"
                          : (theme === "cyan" && "bg-cyan-500") ||
                            (theme === "green" && "bg-green-500") ||
                            (theme === "yellow" && "bg-yellow-500")
                    )}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* RIGHT - Buttons + Theme Switcher */}
          <div className="flex items-center gap-3 shrink-0">
            <ThemeSwitcher scrolled={scrolled} isHomePage={isHomePage} />

            {/* Book Now Button */}
            <Link
              href="/contact"
              className={cn(
                "hidden md:inline-flex px-6 py-2.5 rounded-full text-sm font-semibold transition-all",
                getButtonStyle()
              )}
            >
              Book Now
            </Link>

            {/* Mobile Menu Button */}
            <button
              className={cn(
                "lg:hidden relative w-10 h-10 flex items-center justify-center rounded-full transition-all",
                scrolled 
                  ? "bg-muted/50 text-foreground" 
                  : isHomePage
                    ? "bg-white/10 text-white hover:bg-white/20"
                    : "bg-muted/50 text-foreground"
              )}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden mt-4"
            >
              <div className={cn(
                "flex flex-col gap-2 pb-4 rounded-xl",
                getMobileMenuBg()
              )}>
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "px-4 py-3 text-base font-medium rounded-xl transition-all",
                      getMobileLinkStyle(pathname === link.href)
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                
                <div className="pt-2 space-y-2">
                  <a
                    href={`tel:${siteData.contact.phone}`}
                    className={cn(
                      "flex items-center gap-2 px-4 py-3 text-base font-medium rounded-xl transition-all",
                      getMobilePhoneStyle()
                    )}
                  >
                    <Phone className="h-5 w-5" />
                    {siteData.contact.phone}
                  </a>
                  
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "block w-full text-center py-3 rounded-full font-semibold transition-all",
                      getMobileButtonStyle()
                    )}
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}