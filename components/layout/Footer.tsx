"use client"

import Link from "next/link"
import { Stethoscope, Heart, Facebook, Twitter, Linkedin, Instagram, ExternalLink } from "lucide-react"

import siteData from "@/data/siteData.json"
import { cn } from "@/lib/utils"
import { useTheme } from "@/context/theme-context"

export function Footer() {
  const { theme } = useTheme()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/30 border-t border-border mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                "bg-gradient-to-br text-white",
                theme === "cyan" && "from-cyan-500 to-cyan-600",
                theme === "green" && "from-green-500 to-green-600",
                theme === "yellow" && "from-yellow-500 to-yellow-600"
              )}>
                <Stethoscope className="h-5 w-5" />
              </div>
              <span className={cn(
                "text-xl font-bold",
                theme === "cyan" && "text-cyan-800",
                theme === "green" && "text-green-800",
                theme === "yellow" && "text-yellow-800"
              )}>
                {siteData.clinicName}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {siteData.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/specialists" className="text-muted-foreground hover:text-primary transition-colors">Specialists</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              {siteData.services.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-muted-foreground">{siteData.contact.phone}</li>
              <li className="text-muted-foreground">{siteData.contact.email}</li>
              <li className="text-muted-foreground">{siteData.contact.address}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© {currentYear} 
            <a
                href="https://www.sabdigitech.in/"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center gap-1 font-medium transition-colors",
                  
                  "hover:opacity-80"
                )}
              >
              .  SAB Digitech Service
                <ExternalLink className="h-3 w-3" />
              </a>
            . All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}