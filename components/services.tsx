"use client"

import { Button } from "@/components/ui/button"
import { Truck, ArrowRight, Car, Wrench } from "lucide-react"

const services = [
  {
    icon: Truck,
    title: "Remolque",
    description:
      "Servicio de remolque profesional para todo tipo de vehículos. Transportamos tu coche de forma segura hasta el taller o destino que necesites.",
    features: ["Vehículos ligeros y pesados", "Traslado seguro", "Cobertura amplia"],
  },
  {
    icon: Car,
    title: "Traslado",
    description:
      "Traslado de vehículos entre ciudades o dentro de la zona local. Garantizamos la máxima seguridad y puntualidad en cada servicio.",
    features: ["Entre ciudades", "Entrega puntual", "Seguimiento en tiempo real"],
  },
  {
    icon: Wrench,
    title: "Reparación de Pinchazos",
    description:
      "Asistencia rápida para cambio de ruedas y reparación de pinchazos en carretera. Te ponemos en marcha en minutos.",
    features: ["Cambio de ruedas", "Reparación in situ", "Servicio express"],
  },
]

export function Services() {
  return (
    <section id="servicios" className="py-24 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            Soluciones completas para tu{" "}
            <span className="gradient-text">asistencia vial</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Ofrecemos una amplia gama de servicios de asistencia en carretera para que nunca te quedes tirado.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="glass rounded-2xl p-8 transition-all duration-300 hover:scale-[1.02] hover:glow group"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-4 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2 mb-8">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                variant="ghost"
                className="text-primary hover:text-primary hover:bg-primary/10 gap-2 p-0 h-auto font-medium"
              >
                Más información
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
