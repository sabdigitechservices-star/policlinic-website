"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"
import { Phone, Heart, ArrowRight, Clock, Shield, Award } from "lucide-react"
import { useTheme } from "@/context/theme-context"
import siteData from "@/data/siteData.json"
import { cn } from "@/lib/utils"

export function StaticBackgroundSection() {
  const { theme } = useTheme()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const getThemeGradient = () => {
    switch(theme) {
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

  const features = [
    { icon: Clock, text: "24/7 Emergency Care" },
    { icon: Shield, text: "Expert Doctors" },
    { icon: Award, text: "Certified Facility" },
  ]

  return (
    <section
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{
        backgroundImage: `url('${siteData.background.image || "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&auto=format&fit=crop"}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />
      
      {/* Theme-based Gradient Overlay */}
      <div className={cn(
        "absolute inset-0 opacity-30",
        theme === "cyan" && "bg-gradient-to-r from-cyan-500/30 to-transparent",
        theme === "green" && "bg-gradient-to-r from-green-500/30 to-transparent",
        theme === "yellow" && "bg-gradient-to-r from-yellow-500/30 to-transparent"
      )} />

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.span
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className={cn(
              "inline-block px-4 py-2 rounded-full text-sm font-semibold mb-6",
              "bg-white/10 backdrop-blur-sm text-white border border-white/20"
            )}
          >
            <Heart className="h-4 w-4 inline mr-2" />
            {siteData.tagline}
          </motion.span>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            {siteData.background.title}
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
          >
            {siteData.background.subtitle}
          </motion.p>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center gap-6 mb-10"
          >
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-white/80">
                <feature.icon className="h-5 w-5" />
                <span className="text-sm">{feature.text}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              href="/contact"
              className={cn(
                "inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white",
                "bg-gradient-to-r hover:shadow-lg transition-all",
                getThemeGradient()
              )}
            >
              Contact Us Now
              <ArrowRight className="h-5 w-5" />
            </Link>
            
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white border-2 border-white/30 hover:bg-white/10 transition-all"
            >
              <Phone className="h-5 w-5" />
              Emergency: {siteData.contact.phone}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            fill="white"
            fillOpacity="0.1"
            d="M0,64L80,74.7C160,85,320,107,480,106.7C640,107,800,85,960,80C1120,75,1280,85,1360,90.7L1440,96L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
          />
        </svg>
      </div>
    </section>
  )
}