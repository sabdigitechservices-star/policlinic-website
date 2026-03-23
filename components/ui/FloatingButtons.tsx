"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, Phone, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { useTheme } from "@/context/theme-context"

export function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const { theme } = useTheme()

  const phoneNumber = "8420204635"
  const whatsappNumber = "918420204635"

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`
  }

  const handleWhatsApp = () => {
    const message = "Hello! I'd like to know more about your services."
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    )
  }

  const getThemeGradient = () => {
    switch (theme) {
      case "cyan":
        return "from-cyan-500 to-cyan-600"
      case "green":
        return "from-green-500 to-green-600"
      case "yellow":
        return "from-yellow-500 to-yellow-600"
      default:
        return "from-cyan-500 to-cyan-600"
    }
  }

  return (
    <>
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {/* {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className={cn(
              "fixed bottom-28 right-4 z-50 w-11 h-11 rounded-full shadow-lg",
              "bg-gradient-to-r text-white flex items-center justify-center",
              getThemeGradient()
            )}
          >
            <ChevronUp className="h-5 w-5" />
          </motion.button>
        )} */}
      </AnimatePresence>

      {/* Floating Contact Buttons */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">

        {/* Call Button */}
        <motion.button
          whileHover={{ scale: 1.05, x: -4 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCall}
          className="group relative flex items-center bg-white rounded-full shadow-md hover:shadow-lg transition-all"
        >
          {/* Tooltip */}
          <span className="absolute right-full mr-2 whitespace-nowrap bg-gray-800 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Call Now
          </span>

          <div className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center",
            "bg-gradient-to-r text-white",
            getThemeGradient()
          )}>
            <Phone className="h-5 w-5" />
          </div>
        </motion.button>

        {/* WhatsApp Button */}
        <motion.button
          whileHover={{ scale: 1.05, x: -4 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleWhatsApp}
          className="group relative flex items-center bg-white rounded-full shadow-md hover:shadow-lg transition-all"
        >
          {/* Tooltip */}
          <span className="absolute right-full mr-2 whitespace-nowrap bg-gray-800 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            WhatsApp
          </span>

          <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
            <MessageCircle className="h-5 w-5 text-white" />
          </div>
        </motion.button>
      </div>
    </>
  )
}