"use client"

import { Clock, Users, Shield, MessageSquare } from "lucide-react"

const reasons = [
  {
    icon: Clock,
    title: "Atención Rápida",
    description: "Llegamos a tu ubicación en el menor tiempo posible. Sabemos que cada minuto cuenta cuando estás en una emergencia.",
  },
  {
    icon: Users,
    title: "Trato Profesional",
    description: "Nuestro equipo está formado por profesionales cualificados que te tratarán con respeto y cercanía.",
  },
  {
    icon: Shield,
    title: "Seguridad Garantizada",
    description: "Utilizamos equipos modernos y técnicas seguras para proteger tu vehículo en todo momento.",
  },
  {
    icon: MessageSquare,
    title: "Comunicación Directa",
    description: "Contacta con nosotros por teléfono o WhatsApp. Siempre hay alguien disponible para atenderte.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="nosotros" className="py-24 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
              Por qué elegirnos
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
              Más de una década brindando{" "}
              <span className="gradient-text">confianza</span> en la carretera
            </h2>
            <p className="text-muted-foreground text-lg mb-8 text-pretty">
              En Grúas BVargas nos distinguimos por ofrecer un servicio de calidad, 
              rápido y profesional. Tu tranquilidad es nuestra prioridad.
            </p>

            {/* Benefits list */}
            <div className="space-y-4">
              {[
                "Respuesta inmediata ante emergencias",
                "Precios transparentes sin sorpresas",
                "Equipos modernos y seguros",
                "Servicio personalizado para cada cliente",
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Reason Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map((reason, index) => (
              <div
                key={reason.title}
                className={`glass-light rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] ${
                  index === 1 || index === 2 ? "sm:translate-y-6" : ""
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{reason.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
