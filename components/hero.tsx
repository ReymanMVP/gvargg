"use client"

import { Button } from "@/components/ui/button"
import { Phone, MessageCircle, Clock, Shield, MapPin, Headphones } from "lucide-react"
import Image from "next/image"

const trustBadges = [
  { icon: Clock, label: "Respuesta Rápida", value: "15 min" },
  { icon: Shield, label: "Servicio Seguro", value: "100%" },
  { icon: MapPin, label: "Cobertura Local", value: "24/7" },
  { icon: Headphones, label: "Atención", value: "Siempre" },
]

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-tow-truck.jpg"
          alt="Grúa profesional en carretera"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Disponible las 24 horas, los 7 días de la semana</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 text-balance">
            Asistencia en carretera{" "}
            <span className="gradient-text glow-text">rápida, segura</span> y confiable
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 text-pretty">
            Servicio profesional de grúas y asistencia vial. Estamos contigo cuando más lo necesitas, 
            brindándote la tranquilidad que mereces en cada momento.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 w-full sm:w-auto px-8 py-6 text-lg glow"
              asChild
            >
              <a href="tel:+34600000000">
                <Phone className="w-5 h-5" />
                Solicitar grúa
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary/50 text-foreground hover:bg-primary/10 gap-2 w-full sm:w-auto px-8 py-6 text-lg"
              asChild
            >
              <a href="https://wa.me/34600000000" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5" />
                Hablar por WhatsApp
              </a>
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
            {trustBadges.map((badge) => (
              <div
                key={badge.label}
                className="glass rounded-xl p-4 flex flex-col items-center text-center transition-transform hover:scale-105"
              >
                <badge.icon className="w-8 h-8 text-primary mb-2" />
                <span className="text-2xl font-bold text-foreground">{badge.value}</span>
                <span className="text-sm text-muted-foreground">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/50 flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-primary" />
        </div>
      </div>
    </section>
  )
}
