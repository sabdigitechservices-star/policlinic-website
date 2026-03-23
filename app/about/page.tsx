"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, Users, Calendar, Stethoscope, ArrowRight, Target, Eye } from "lucide-react"
import { useTheme } from "@/context/theme-context"
import siteData from "@/data/siteData.json"
import { cn } from "@/lib/utils"

export default function AboutPage() {
  const { theme } = useTheme()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <main className="pt-28">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-muted/30 to-transparent">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "text-4xl md:text-5xl font-bold mb-6",
                theme === "cyan" && "text-cyan-800",
                theme === "green" && "text-green-800",
                theme === "yellow" && "text-yellow-800"
              )}
            >
              About {siteData.clinicName}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-muted-foreground"
            >
              {siteData.description}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={siteData.about.image}
                  alt="About Us"
                  width={600}
                  height={500}
                  className="w-full h-auto"
                />
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-t",
                  theme === "cyan" && "from-cyan-500/20",
                  theme === "green" && "from-green-500/20",
                  theme === "yellow" && "from-yellow-500/20"
                )} />
              </div>
            </motion.div>

            <div className="space-y-6">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className={cn(
                  "text-3xl font-bold",
                  theme === "cyan" && "text-cyan-800",
                  theme === "green" && "text-green-800",
                  theme === "yellow" && "text-yellow-800"
                )}
              >
                {siteData.about.title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground leading-relaxed"
              >
                {siteData.about.description}
              </motion.p>

              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-3">
                  <Target className={cn(
                    "h-5 w-5 mt-0.5",
                    theme === "cyan" && "text-cyan-500",
                    theme === "green" && "text-green-500",
                    theme === "yellow" && "text-yellow-500"
                  )} />
                  <div>
                    <h3 className="font-semibold mb-1">Our Mission</h3>
                    <p className="text-sm text-muted-foreground">{siteData.about.mission}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Eye className={cn(
                    "h-5 w-5 mt-0.5",
                    theme === "cyan" && "text-cyan-500",
                    theme === "green" && "text-green-500",
                    theme === "yellow" && "text-yellow-500"
                  )} />
                  <div>
                    <h3 className="font-semibold mb-1">Our Vision</h3>
                    <p className="text-sm text-muted-foreground">{siteData.about.vision}</p>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className={cn(
                  "inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white transition-all",
                  "bg-gradient-to-r hover:shadow-lg",
                  theme === "cyan" && "from-cyan-500 to-cyan-600",
                  theme === "green" && "from-green-500 to-green-600",
                  theme === "yellow" && "from-yellow-500 to-yellow-600"
                )}
              >
                Meet Our Doctors
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}