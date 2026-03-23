"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useTheme } from "@/context/theme-context"
import siteData from "@/data/siteData.json"
import { cn } from "@/lib/utils"

export default function ContactPage() {
  const { theme } = useTheme()
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle')
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus('success')
    setTimeout(() => setFormStatus('idle'), 3000)
    setFormData({ name: "", email: "", phone: "", message: "" })
  }

  const contactInfo = [
    { icon: Phone, label: "Phone", value: siteData.contact.phone, href: `tel:${siteData.contact.phone}` },
    { icon: Mail, label: "Email", value: siteData.contact.email, href: `mailto:${siteData.contact.email}` },
    { icon: MapPin, label: "Location", value: siteData.contact.address, href: "#" },
    { icon: Clock, label: "Hours", value: siteData.contact.hours, href: "#" },
  ]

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
                theme === "cyan" && "text-cyan-800",
                theme === "green" && "text-green-800",
                theme === "yellow" && "text-yellow-800"
              )}
            >
              Get in Touch
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-muted-foreground"
            >
              We're here to help. Contact us for appointments or any questions.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border hover:shadow-md transition-all"
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      "bg-gradient-to-br text-white",
                      theme === "cyan" && "from-cyan-500 to-cyan-600",
                      theme === "green" && "from-green-500 to-green-600",
                      theme === "yellow" && "from-yellow-500 to-yellow-600"
                    )}>
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <p className={cn(
                        "font-medium",
                        theme === "cyan" && "text-cyan-800",
                        theme === "green" && "text-green-800",
                        theme === "yellow" && "text-yellow-800"
                      )}>
                        {item.value}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <div className="bg-card rounded-2xl p-8 border border-border">
                <h2 className={cn(
                  "text-2xl font-bold mb-6",
                  theme === "cyan" && "text-cyan-800",
                  theme === "green" && "text-green-800",
                  theme === "yellow" && "text-yellow-800"
                )}>
                  Send a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                  </div>

                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
                    required
                  />

                  <textarea
                    rows={4}
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                    required
                  />

                  <button
                    type="submit"
                    className={cn(
                      "w-full py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all",
                      "bg-gradient-to-r hover:shadow-lg",
                      theme === "cyan" && "from-cyan-500 to-cyan-600",
                      theme === "green" && "from-green-500 to-green-600",
                      theme === "yellow" && "from-yellow-500 to-yellow-600"
                    )}
                  >
                    Send Message
                    <Send className="h-4 w-4" />
                  </button>

                  {formStatus === 'success' && (
                    <div className="flex items-center gap-2 p-3 bg-green-100 text-green-700 rounded-xl">
                      <CheckCircle className="h-5 w-5" />
                      Message sent successfully! We'll get back to you soon.
                    </div>
                  )}
                </form>
              </div>
            </motion.div>
          </div>

          {/* Map */}
          <div className="mt-16">
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a3169897b6f%3A0xb6f6b7b7b7b7b7b7!2sFulton%20St%2C%20New%20York%2C%20NY%2010007!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}