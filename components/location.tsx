"use client"

import { MapPin, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Location() {
  return (
    <section id="localizacion" className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
            Localización
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            Nuestra <span className="gradient-text">zona de cobertura</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Ofrecemos servicio de asistencia en carretera en Sevilla y todas las localidades cercanas.
          </p>
        </div>

        <div className="glass rounded-3xl overflow-hidden">
          <div className="grid lg:grid-cols-3">
            {/* Map Area */}
            <div className="lg:col-span-2 relative h-[300px] lg:h-[450px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3178.0661619871897!2d-5.290489223641095!3d37.22439524373721!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0d6e5e9c5e4a6b%3A0x6b8b8b8b8b8b8b8b!2sCtra.%20Sevilla%20M%C3%A1laga%2C%2041540%20La%20Puebla%20de%20Cazalla%2C%20Sevilla!5e0!3m2!1ses!2ses!4v1699900000000!5m2!1ses!2ses"
                className="absolute inset-0 w-full h-full border-0 grayscale opacity-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de ubicación - Grúas BVargas"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/50 lg:block hidden" />
            </div>

            {/* Location Info */}
            <div className="p-8 lg:p-10 flex flex-col justify-center">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <MapPin className="w-7 h-7 text-primary" />
              </div>

              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Sevilla y Provincia
              </h3>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                Nuestra base se encuentra en Ctra. Sevilla Málaga, 0, 41540 Puebla de Cazalla (La), Sevilla. 
                Cubrimos toda la provincia de Sevilla y localidades cercanas.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  "Base: La Puebla de Cazalla",
                  "Sevilla capital y área metropolitana",
                  "Zona Sur: Osuna, Estepa, Écija",
                  "Zona Este: Morón de la Frontera, Arahal",
                  "Zona Norte: Carmona, Alcalá de Guadaíra",
                ].map((zone) => (
                  <div key={zone} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Navigation className="w-4 h-4 text-primary flex-shrink-0" />
                    {zone}
                  </div>
                ))}
              </div>

              <Button
                className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                asChild
              >
                <a
                  href="https://www.google.com/maps/place/Ctra.+Sevilla+M%C3%A1laga,+41540+La+Puebla+de+Cazalla,+Sevilla"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="w-4 h-4" />
                  Ver en Google Maps
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
