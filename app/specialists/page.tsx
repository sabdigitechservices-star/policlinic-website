"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Award } from "lucide-react"
import { useTheme } from "@/context/theme-context"
import siteData from "@/data/siteData.json"
import { cn } from "@/lib/utils"

export default function SpecialistsPage() {
  const { theme } = useTheme()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  // Theme color mappings
  const themeColors = {
    cyan: {
      heading: "text-cyan-800",
      icon: "text-cyan-500",
      name: "text-cyan-900",
      button: "from-cyan-500 to-cyan-600",
    },
    green: {
      heading: "text-green-800",
      icon: "text-green-500",
      name: "text-green-900",
      button: "from-green-500 to-green-600",
    },
    yellow: {
      heading: "text-yellow-800",
      icon: "text-yellow-500",
      name: "text-yellow-900",
      button: "from-yellow-500 to-yellow-600",
    },
  }

  const currentTheme = themeColors[theme as keyof typeof themeColors] || themeColors.cyan

  return (
    <main className="pt-28">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-muted/30 to-transparent">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "text-4xl md:text-5xl font-bold mb-4",
                currentTheme.heading
              )}
            >
              Meet Our Specialists
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-muted-foreground"
            >
              Expert doctors dedicated to your health and wellbeing
            </motion.p>
          </div>
        </div>
      </section>

      {/* Specialists Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteData.specialists.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div
                      className={cn(
                        "absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold",
                        doctor.available
                          ? "bg-green-500 text-white"
                          : "bg-gray-500 text-white"
                      )}
                    >
                      {doctor.available ? "Available" : "On Leave"}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className={cn("h-4 w-4", currentTheme.icon)} />
                      <span className="text-sm text-muted-foreground">
                        {doctor.specialty}
                      </span>
                    </div>

                    <h3 className={cn("text-xl font-bold mb-1", currentTheme.name)}>
                      {doctor.name}
                    </h3>

                    <p className="text-sm text-muted-foreground mb-4">
                      {doctor.experience}+ years experience
                    </p>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {doctor.bio}
                    </p>

                    <div className="flex gap-3 pt-4 border-t border-border">
                      {doctor.available ? (
                        <Link
                          href={`/contact?doctor=${encodeURIComponent(doctor.name)}`}
                          className={cn(
                            "flex-1 text-center py-2 rounded-full text-sm font-semibold transition-all",
                            "bg-gradient-to-r text-white hover:opacity-90",
                            currentTheme.button
                          )}
                        >
                          Book Appointment
                        </Link>
                      ) : (
                        <button
                          disabled
                          className="flex-1 text-center py-2 rounded-full text-sm font-semibold bg-gray-400 text-white cursor-not-allowed"
                        >
                          Unavailable
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}