"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { 
  ArrowRight, Send, MessageCircle, Heart, Baby, Sparkles, Activity, 
  Brain, Stethoscope, ChevronLeft, ChevronRight, Play, Pause,
  Star, Calendar, Clock, Users, Award, Shield, Microscope, Ambulance, 
  Wallet, Quote, ChevronDown, ChevronUp, Circle
} from "lucide-react"

import siteData from "@/data/siteData.json"
import { cn } from "@/lib/utils"
import { useTheme } from "@/context/theme-context"
import { StaticBackgroundSection } from "@/components/sections/StaticBackgroundSection"

export default function HomePage() {
  const { theme } = useTheme()
  const [formData, setFormData] = useState({ name: "", phone: "" })
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const aboutRef = useRef(null)
  const isAboutInView = useInView(aboutRef, { once: false, margin: "-100px" })

  // Array of background images for sliding effect
  const backgroundImages = [
    "https://plus.unsplash.com/premium_photo-1661281397737-9b5d75b52beb?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1681967011376-5196197ed473?q=80&w=1230&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ]

  const [bgImageIndex, setBgImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setBgImageIndex((prev) => (prev + 1) % backgroundImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Hello! I'm ${formData.name}. Please call me back at ${formData.phone}`;
    const whatsappUrl = `https://wa.me/918420204635?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setFormData({ name: "", phone: "" })
  }

  // Array of images for about sliding
  const aboutImages = [
    siteData.about.image,
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1638202993928-5268ee5d74bd?w=800&auto=format&fit=crop",
  ]

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % aboutImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, aboutImages.length])

  const nextImage = () => {
    setIsAutoPlaying(false)
    setCurrentImageIndex((prev) => (prev + 1) % aboutImages.length)
  }

  const prevImage = () => {
    setIsAutoPlaying(false)
    setCurrentImageIndex((prev) => (prev - 1 + aboutImages.length) % aboutImages.length)
  }

const bubbles = [...Array(8)].map((_, i) => ({
  id: i,
  size: Math.random() * 40 + 15,
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: Math.random() * 8 + 4,
  delay: Math.random() * 3,
  xMove: Math.random() * 40 - 20,
  yMove: Math.random() * 40 - 20, 
}))
  const iconMap: Record<string, any> = {
    Heart: Heart,
    Baby: Baby,
    Sparkles: Sparkles,
    Activity: Activity,
    Brain: Brain,
    Stethoscope: Stethoscope,
    Microscope: Microscope,
    Ambulance: Ambulance,
    Wallet: Wallet,
    Shield: Shield,
  }

  const whyChooseUsIcons: Record<string, any> = {
    Stethoscope: Stethoscope,
    Microscope: Microscope,
    Ambulance: Ambulance,
    Wallet: Wallet,
    Shield: Shield,
  }

  // Theme-based gradient for overlay
  const getThemeGradient = () => {
    switch(theme) {
      case "cyan": return "from-cyan-500/20 via-cyan-500/5 to-transparent"
      case "green": return "from-green-500/20 via-green-500/5 to-transparent"
      case "yellow": return "from-yellow-500/20 via-yellow-500/5 to-transparent"
      default: return "from-cyan-500/20 via-cyan-500/5 to-transparent"
    }
  }

  // Theme-based text color for hero heading
  const getHeroHeadingColor = () => {
    switch(theme) {
      case "cyan": return "text-cyan-100"
      case "green": return "text-green-100"
      case "yellow": return "text-yellow-100"
      default: return "text-white"
    }
  }

  return (
    <main>
      {/* Hero Section with Sliding Background Image */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16 md:pt-20 lg:pt-24">
        {/* Sliding Background Images */}
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={bgImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={backgroundImages[bgImageIndex]}
                alt="Hero Background"
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </AnimatePresence>
          
          {/* Theme-based Gradient Overlay */}
          <div className={cn(
            "absolute inset-0 bg-gradient-to-b",
            theme === "cyan" && "from-cyan-900/70 via-cyan-900/40 to-white/80",
            theme === "green" && "from-green-900/70 via-green-900/40 to-white/80",
            theme === "yellow" && "from-yellow-900/70 via-yellow-900/40 to-white/80"
          )} />
          
          {/* Additional White Gradient for Smooth Dissolve */}
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-white via-white/80 to-transparent" />
        </div>

        {/* Floating Abstract Shapes - Theme based */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className={cn(
              "absolute top-20 left-[10%] w-72 h-72 rounded-full blur-3xl",
              theme === "cyan" && "bg-cyan-500/20",
              theme === "green" && "bg-green-500/20",
              theme === "yellow" && "bg-yellow-500/20"
            )}
            animate={{ scale: [1, 1.2, 1], x: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className={cn(
              "absolute bottom-20 right-[5%] w-96 h-96 rounded-full blur-3xl",
              theme === "cyan" && "bg-cyan-500/20",
              theme === "green" && "bg-green-500/20",
              theme === "yellow" && "bg-yellow-500/20"
            )}
            animate={{ scale: [1, 1.3, 1], y: [0, -30, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
          <motion.div
            className={cn(
              "absolute top-1/2 right-1/3 w-64 h-64 rounded-full blur-3xl",
              theme === "cyan" && "bg-cyan-500/20",
              theme === "green" && "bg-green-500/20",
              theme === "yellow" && "bg-yellow-500/20"
            )}
            animate={{ scale: [1, 1.1, 1], x: [0, -20, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
        </div>

        {/* Wobble Bubbles around Doctor */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {bubbles.map((bubble) => (
            <motion.div
              key={bubble.id}
              className={cn(
                "absolute rounded-full backdrop-blur-sm",
                theme === "cyan" && "bg-cyan-400/30",
                theme === "green" && "bg-green-400/30",
                theme === "yellow" && "bg-yellow-400/30",
                "border border-white/30"
              )}
              style={{
                width: bubble.size,
                height: bubble.size,
                left: `${bubble.left}%`,
                top: `${bubble.top}%`,
              }}
              animate={{
                y: [0, bubble.yMove || -20, 0],
                x: [0, bubble.xMove, 0],
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: bubble.duration,
                delay: bubble.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {typeof window !== 'undefined' && [...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className={cn(
                "absolute w-1 h-1 rounded-full",
                theme === "cyan" && "bg-cyan-400",
                theme === "green" && "bg-green-400",
                theme === "yellow" && "bg-yellow-400"
              )}
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: 0,
              }}
              animate={{
                y: [null, -80],
                opacity: [0, 0.4, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 md:space-y-8 order-2 lg:order-1 mt-8 lg:mt-0">
               {/* Main Heading - Theme based text color */}
              <motion.h1
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className={cn(
                  "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-center lg:text-left -mt-8",
                  "drop-shadow-lg",
                  getHeroHeadingColor()
                )}
              >
                {siteData.hero.title}
              </motion.h1>
              {/* Glass Card Form - Mobile Optimized */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="glass-card rounded-2xl p-4 sm:p-5 max-w-sm mx-auto lg:mx-0"
              >
                <h3 className={cn(
                  "text-base sm:text-lg font-semibold mb-3 flex items-center gap-2",
                  theme === "cyan" && "text-cyan-700",
                  theme === "green" && "text-green-700",
                  theme === "yellow" && "text-yellow-700"
                )}>
                  <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                  {siteData.hero.requestCall.title}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm backdrop-blur-sm"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm backdrop-blur-sm"
                    required
                  />
                  <button
                    type="submit"
                    className={cn(
                      "w-full py-2 sm:py-2.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 text-sm",
                      "bg-gradient-to-r hover:shadow-lg transition-all",
                      theme === "cyan" && "from-cyan-500 to-cyan-600",
                      theme === "green" && "from-green-500 to-green-600",
                      theme === "yellow" && "from-yellow-500 to-yellow-600"
                    )}
                  >
                    Send Request
                    <Send className="h-3 w-3 sm:h-4 sm:w-4" />
                  </button>
                </form>
                <p className="text-xs text-muted-foreground mt-3 text-center">We'll respond via WhatsApp</p>
              </motion.div>

              {/* Supporting Text */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-muted-foreground text-sm max-w-sm mx-auto lg:mx-0 text-center lg:text-left"
              >
                {siteData.hero.requestCall.description}
              </motion.p>

             
            </div>

{/* Right Side - Doctor Image */}
<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 0.4 }}
  className="relative flex justify-center order-1 lg:order-2"
>
  <div className="relative w-full max-w-[280px] sm:max-w-[250px] md:max-w-[340px] -mt-14">
    {/* Theme-based shadow glow around doctor */}
    <div className={cn(
      "absolute inset-0 rounded-full blur-2xl opacity-50",
      theme === "cyan" && "bg-cyan-500/30",
      theme === "green" && "bg-green-500/30",
      theme === "yellow" && "bg-yellow-500/30"
    )} />
    
    <motion.div
      className="relative"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <Image
        src={siteData.hero.image}
        alt="Doctor"
        width={400}
        height={480}
        className="w-full h-auto object-contain drop-shadow-2xl"
        priority
        quality={90}
        sizes="(max-width: 640px) 280px, (max-width: 768px) 320px, (max-width: 1024px) 380px, 450px"
      />
    </motion.div>

    {/* Book Online Button - Mobile Optimized */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9 }}
      className="absolute -bottom-6 sm:-bottom-8 left-1/2 -translate-x-1/2 w-fit z-20"
    >
      <Link
        href="/contact"
        className={cn(
          "inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold text-white shadow-lg text-xs sm:text-sm",
          "bg-gradient-to-r hover:shadow-xl transition-all whitespace-nowrap",
          theme === "cyan" && "from-cyan-500 to-cyan-600",
          theme === "green" && "from-green-500 to-green-600",
          theme === "yellow" && "from-yellow-500 to-yellow-600"
        )}
      >
        {siteData.hero.buttonText}
        <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
      </Link>
    </motion.div>
  </div>
</motion.div>
          </div>
        </div>

        {/* Bottom Wave - Dissolves into white */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
          >
            <path
              fill="white"
              d="M0,64L80,74.7C160,85,320,107,480,106.7C640,107,800,85,960,80C1120,75,1280,85,1360,90.7L1440,96L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            />
          </svg>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {Object.entries(siteData.about.stats).map(([key, value], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="text-center p-3 md:p-4 rounded-xl bg-white shadow-md hover:shadow-lg transition-all"
              >
                <p className={cn(
                  "text-2xl md:text-3xl lg:text-4xl font-bold",
                  theme === "cyan" && "text-cyan-600",
                  theme === "green" && "text-green-600",
                  theme === "yellow" && "text-yellow-600"
                )}>
                  {value}
                </p>
                <p className="text-xs md:text-sm text-muted-foreground capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rest of the sections remain the same */}
      {/* Why Choose Us Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 md:mb-12">
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className={cn(
                "inline-block px-3 md:px-4 py-1 md:py-2 rounded-full text-xs md:text-sm font-semibold mb-4",
                theme === "cyan" && "bg-cyan-100 text-cyan-700",
                theme === "green" && "bg-green-100 text-green-700",
                theme === "yellow" && "bg-yellow-100 text-yellow-700"
              )}
            >
              <Award className="h-3 w-3 md:h-4 md:w-4 inline mr-1 md:mr-2" />
              Why Choose Us
            </motion.span>
            <h2 className={cn(
              "text-2xl md:text-3xl lg:text-4xl font-bold",
              theme === "cyan" && "text-cyan-800",
              theme === "green" && "text-green-800",
              theme === "yellow" && "text-yellow-800"
            )}>
              We're Committed to Your Health
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {siteData.whyChooseUs.map((item, index) => {
              const Icon = whyChooseUsIcons[item.icon] || Shield
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="text-center p-4 md:p-6 rounded-2xl bg-white shadow-md hover:shadow-xl transition-all"
                >
                  <div className={cn(
                    "w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 rounded-2xl flex items-center justify-center",
                    "bg-gradient-to-br text-white",
                    theme === "cyan" && "from-cyan-500 to-cyan-600",
                    theme === "green" && "from-green-500 to-green-600",
                    theme === "yellow" && "from-yellow-500 to-yellow-600"
                  )}>
                    <Icon className="h-6 w-6 md:h-8 md:w-8" />
                  </div>
                  <h3 className="text-base md:text-xl font-semibold mb-1 md:mb-2">{item.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-20 relative overflow-hidden bg-muted/30" ref={aboutRef}>
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isAboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl group">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className="relative h-[300px] md:h-[400px] lg:h-[500px] w-full"
                  >
                    <Image
                      src={aboutImages[currentImageIndex]}
                      alt={`About us image ${currentImageIndex + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className={cn(
                      "absolute inset-0 bg-gradient-to-t",
                      theme === "cyan" && "from-cyan-900/40 via-transparent",
                      theme === "green" && "from-green-900/40 via-transparent",
                      theme === "yellow" && "from-yellow-900/40 via-transparent"
                    )} />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                  {aboutImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => { setIsAutoPlaying(false); setCurrentImageIndex(idx) }}
                      className={cn(
                        "h-1.5 md:h-2 rounded-full transition-all duration-300",
                        idx === currentImageIndex ? "w-6 md:w-8 bg-white" : "w-1.5 md:w-2 bg-white/50 hover:bg-white/80"
                      )}
                    />
                  ))}
                </div>

                <button onClick={prevImage} className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-all z-10">
                  <ChevronLeft className="h-4 w-4 md:h-6 md:w-6 text-white" />
                </button>
                <button onClick={nextImage} className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-all z-10">
                  <ChevronRight className="h-4 w-4 md:h-6 md:w-6 text-white" />
                </button>
                <button onClick={() => setIsAutoPlaying(!isAutoPlaying)} className="absolute top-2 md:top-4 right-2 md:right-4 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-all z-10">
                  {isAutoPlaying ? <Pause className="h-4 w-4 md:h-5 md:w-5 text-white" /> : <Play className="h-4 w-4 md:h-5 md:w-5 text-white" />}
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isAboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="space-y-4 md:space-y-6"
            >
              <span className={cn(
                "inline-flex items-center gap-2 px-3 md:px-4 py-1 md:py-2 rounded-full text-xs md:text-sm font-semibold",
                theme === "cyan" && "bg-cyan-100 text-cyan-700",
                theme === "green" && "bg-green-100 text-green-700",
                theme === "yellow" && "bg-yellow-100 text-yellow-700"
              )}>
                <Heart className="h-3 w-3 md:h-4 md:w-4" />
                About Us
              </span>

              <h2 className={cn("text-2xl md:text-3xl lg:text-4xl font-bold", theme === "cyan" && "text-cyan-800", theme === "green" && "text-green-800", theme === "yellow" && "text-yellow-800")}>
                {siteData.about.title}
              </h2>

              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{siteData.about.description}</p>

              <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  onHoverStart={() => setHoveredCard(1)}
                  onHoverEnd={() => setHoveredCard(null)}
                  className={cn(
                    "p-4 md:p-5 rounded-xl md:rounded-2xl transition-all cursor-pointer",
                    theme === "cyan" && "bg-cyan-50 border border-cyan-200",
                    theme === "green" && "bg-green-50 border border-green-200",
                    theme === "yellow" && "bg-yellow-50 border border-yellow-200",
                    hoveredCard === 1 && "shadow-xl"
                  )}
                >
                  <div className={cn("w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center mb-2 md:mb-3", theme === "cyan" && "bg-cyan-500 text-white", theme === "green" && "bg-green-500 text-white", theme === "yellow" && "bg-yellow-500 text-black")}>
                    <Heart className="h-5 w-5 md:h-6 md:w-6" />
                  </div>
                  <h3 className="font-semibold text-base md:text-lg mb-1 md:mb-2">Our Mission</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">{siteData.about.mission}</p>
                </motion.div>

                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  onHoverStart={() => setHoveredCard(2)}
                  onHoverEnd={() => setHoveredCard(null)}
                  className={cn(
                    "p-4 md:p-5 rounded-xl md:rounded-2xl transition-all cursor-pointer",
                    theme === "cyan" && "bg-cyan-50 border border-cyan-200",
                    theme === "green" && "bg-green-50 border border-green-200",
                    theme === "yellow" && "bg-yellow-50 border border-yellow-200",
                    hoveredCard === 2 && "shadow-xl"
                  )}
                >
                  <div className={cn("w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center mb-2 md:mb-3", theme === "cyan" && "bg-cyan-500 text-white", theme === "green" && "bg-green-500 text-white", theme === "yellow" && "bg-yellow-500 text-black")}>
                    <Sparkles className="h-5 w-5 md:h-6 md:w-6" />
                  </div>
                  <h3 className="font-semibold text-base md:text-lg mb-1 md:mb-2">Our Vision</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">{siteData.about.vision}</p>
                </motion.div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                {Object.entries(siteData.about.stats).map(([key, value], index) => (
                  <motion.div
                    key={key}
                    whileHover={{ y: -3, scale: 1.02 }}
                    className={cn(
                      "p-2 md:p-4 rounded-lg md:rounded-xl text-center transition-all cursor-pointer",
                      index === 0 ? cn("bg-gradient-to-br text-white", theme === "cyan" && "from-cyan-500 to-cyan-600", theme === "green" && "from-green-500 to-green-600", theme === "yellow" && "from-yellow-500 to-yellow-600") : "bg-white shadow-md border border-border hover:shadow-lg"
                    )}
                  >
                    <p className="text-base md:text-2xl font-bold">{value}</p>
                    <p className={cn("text-[10px] md:text-xs mt-0.5 md:mt-1 capitalize", index === 0 ? "text-white/90" : "text-muted-foreground")}>
                      {key.replace(/([A-Z])/g, ' $1')}
                    </p>
                  </motion.div>
                ))}
              </div>

              <Link href="/about" className={cn("inline-flex items-center gap-2 text-sm md:text-base font-medium group", theme === "cyan" && "text-cyan-600", theme === "green" && "text-green-600", theme === "yellow" && "text-yellow-600")}>
                Learn More About Us
                <ArrowRight className="h-3 w-3 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 md:mb-12">
            <h2 className={cn("text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4", theme === "cyan" && "text-cyan-800", theme === "green" && "text-green-800", theme === "yellow" && "text-yellow-800")}>
              Our Services
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">Comprehensive healthcare services tailored to your needs</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {siteData.services.map((service, index) => {
              const Icon = iconMap[service.icon] || Stethoscope
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="p-4 md:p-6 rounded-2xl bg-white shadow-md hover:shadow-xl transition-all cursor-pointer border border-border group"
                >
                  <div className={cn("w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center mb-3 md:mb-4 bg-gradient-to-br text-white", theme === "cyan" && "from-cyan-500 to-cyan-600", theme === "green" && "from-green-500 to-green-600", theme === "yellow" && "from-yellow-500 to-yellow-600")}>
                    <Icon className="h-5 w-5 md:h-6 md:w-6" />
                  </div>
                  <h3 className="text-base md:text-xl font-semibold mb-1 md:mb-2">{service.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground mb-2 md:mb-3">{service.description}</p>
                  <p className="text-[10px] md:text-xs text-primary/70">📋 {service.details}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <StaticBackgroundSection />

      {/* Doctors Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 md:mb-12">
            <span className={cn("inline-block px-3 md:px-4 py-1 md:py-2 rounded-full text-xs md:text-sm font-semibold mb-4", theme === "cyan" && "bg-cyan-100 text-cyan-700", theme === "green" && "bg-green-100 text-green-700", theme === "yellow" && "bg-yellow-100 text-yellow-700")}>
              <Users className="h-3 w-3 md:h-4 md:w-4 inline mr-1 md:mr-2" />
              Meet Our Team
            </span>
            <h2 className={cn("text-2xl md:text-3xl lg:text-4xl font-bold", theme === "cyan" && "text-cyan-800", theme === "green" && "text-green-800", theme === "yellow" && "text-yellow-800")}>
              Expert Medical Specialists
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {siteData.specialists.slice(0, 3).map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all"
              >
                <div className="relative h-48 md:h-64">
                  <Image src={doctor.image} alt={doctor.name} fill className="object-cover" />
                  <div className={cn("absolute top-3 md:top-4 right-3 md:right-4 px-1.5 md:px-2 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-semibold", doctor.available ? "bg-green-500 text-white" : "bg-gray-500 text-white")}>
                    {doctor.available ? "Available" : "On Leave"}
                  </div>
                </div>
                <div className="p-4 md:p-6">
                  <div className="flex items-center gap-0.5 md:gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 md:h-4 md:w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <h3 className="text-base md:text-xl font-bold mb-0.5 md:mb-1">{doctor.name}</h3>
                  <p className={cn("text-xs md:text-sm font-semibold mb-2", theme === "cyan" && "text-cyan-600", theme === "green" && "text-green-600", theme === "yellow" && "text-yellow-600")}>
                    {doctor.specialty}
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground mb-3 line-clamp-2">{doctor.bio}</p>
                  <div className="flex items-center justify-between text-[10px] md:text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Users className="h-2.5 w-2.5 md:h-3 md:w-3" /> {doctor.patients}+ Patients</span>
                    <span className="flex items-center gap-1"><Clock className="h-2.5 w-2.5 md:h-3 md:w-3" /> {doctor.experience}+ Years</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8 md:mt-10">
            <Link href="/specialists" className={cn("inline-flex items-center gap-2 text-sm md:text-base font-semibold group", theme === "cyan" && "text-cyan-600", theme === "green" && "text-green-600", theme === "yellow" && "text-yellow-600")}>
              View All Specialists
              <ArrowRight className="h-3 w-3 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 md:mb-12">
            <span className={cn("inline-block px-3 md:px-4 py-1 md:py-2 rounded-full text-xs md:text-sm font-semibold mb-4", theme === "cyan" && "bg-cyan-100 text-cyan-700", theme === "green" && "bg-green-100 text-green-700", theme === "yellow" && "bg-yellow-100 text-yellow-700")}>
              <Quote className="h-3 w-3 md:h-4 md:w-4 inline mr-1 md:mr-2" />
              Testimonials
            </span>
            <h2 className={cn("text-2xl md:text-3xl lg:text-4xl font-bold", theme === "cyan" && "text-cyan-800", theme === "green" && "text-green-800", theme === "yellow" && "text-yellow-800")}>
              What Our Patients Say
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {siteData.testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-4 md:p-6 rounded-2xl shadow-md hover:shadow-xl transition-all"
              >
                <div className="flex gap-0.5 md:gap-1 mb-3 md:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 md:h-5 md:w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4 italic">"{testimonial.content}"</p>
                <div className="border-t pt-3 md:pt-4">
                  <p className="text-sm md:text-base font-semibold">{testimonial.name}</p>
                  <p className="text-xs md:text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-[10px] md:text-xs text-muted-foreground mt-1 flex items-center gap-1"><Calendar className="h-2.5 w-2.5 md:h-3 md:w-3" /> {testimonial.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 md:mb-12">
            <span className={cn("inline-block px-3 md:px-4 py-1 md:py-2 rounded-full text-xs md:text-sm font-semibold mb-4", theme === "cyan" && "bg-cyan-100 text-cyan-700", theme === "green" && "bg-green-100 text-green-700", theme === "yellow" && "bg-yellow-100 text-yellow-700")}>
              Health Tips
            </span>
            <h2 className={cn("text-2xl md:text-3xl lg:text-4xl font-bold", theme === "cyan" && "text-cyan-800", theme === "green" && "text-green-800", theme === "yellow" && "text-yellow-800")}>
              Latest Health Articles
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {siteData.blog.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all"
              >
                <div className="h-32 md:h-48 bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                  <Stethoscope className="h-10 w-10 md:h-16 md:w-16 text-primary/40" />
                </div>
                <div className="p-4 md:p-6">
                  <div className="flex flex-wrap items-center gap-1 md:gap-2 text-[10px] md:text-xs text-muted-foreground mb-2">
                    <span className={cn("px-1.5 md:px-2 py-0.5 rounded-full", theme === "cyan" && "bg-cyan-100 text-cyan-700", theme === "green" && "bg-green-100 text-green-700", theme === "yellow" && "bg-yellow-100 text-yellow-700")}>
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1"><Clock className="h-2.5 w-2.5" /> {post.readTime}</span>
                    <span className="flex items-center gap-1"><Calendar className="h-2.5 w-2.5" /> {post.date}</span>
                  </div>
                  <h3 className="text-sm md:text-lg font-bold mb-1 md:mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <div className="text-center mb-10 md:mb-12">
            <h2 className={cn("text-2xl md:text-3xl lg:text-4xl font-bold", theme === "cyan" && "text-cyan-800", theme === "green" && "text-green-800", theme === "yellow" && "text-yellow-800")}>
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3 md:space-y-4">
            {siteData.faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-md"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-4 md:px-6 py-3 md:py-4 flex items-center justify-between text-left font-medium text-sm md:text-base hover:bg-muted/30 transition-colors"
                >
                  <span>{faq.question}</span>
                  {openFaq === index ? <ChevronUp className="h-4 w-4 md:h-5 md:w-5" /> : <ChevronDown className="h-4 w-4 md:h-5 md:w-5" />}
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-4 md:px-6 pb-3 md:pb-4 text-xs md:text-sm text-muted-foreground border-t"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}