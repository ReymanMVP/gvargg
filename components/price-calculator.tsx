"use client"

import { useState } from "react"
import { Calculator, Route, Euro, Phone, MessageCircle, Car, Truck, Container, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const PRICE_PER_KM = 1.20

const SERVICE_TYPES = [
  {
    id: "ligero",
    name: "Servicio Ligero",
    description: "Asistencia a vehículos ligeros",
    price: 40,
    icon: Car,
    includes: ["Turismos (coches normales)", "Motos", "SUVs pequeños / medianos", "Vehículos hasta ≈ 2.500 kg"],
  },
  {
    id: "medio",
    name: "Servicio Medio",
    description: "Transporte de vehículos comerciales ligeros",
    price: 60,
    icon: Truck,
    includes: ["Furgonetas", "SUVs grandes", "Monovolúmenes", "Vehículos hasta ≈ 3.500 kg"],
  },
  {
    id: "pesado",
    name: "Servicio Pesado / Especial",
    description: "Transporte especial y vehículos sobredimensionados",
    price: 80,
    icon: Container,
    includes: ["Camiones", "Maquinaria", "Tractores", "Autocaravanas grandes", "Vehículos fuera de medidas estándar"],
  },
]

export function PriceCalculator() {
  const [kilometers, setKilometers] = useState<string>("")
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [totalPrice, setTotalPrice] = useState<number | null>(null)

  const handleCalculate = () => {
    const km = parseFloat(kilometers)
    const service = SERVICE_TYPES.find((s) => s.id === selectedService)
    
    if (!isNaN(km) && km > 0 && service) {
      const kmPrice = km * PRICE_PER_KM
      const total = service.price + kmPrice
      setTotalPrice(total)
    } else {
      setTotalPrice(null)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && selectedService) {
      handleCalculate()
    }
  }

  const selectedServiceData = SERVICE_TYPES.find((s) => s.id === selectedService)
  const canCalculate = selectedService !== null && kilometers !== "" && parseFloat(kilometers) > 0

  return (
    <section id="calculadora" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
            Calculadora
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            Calcula el <span className="gradient-text">precio</span> de tu servicio
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Selecciona el tipo de servicio e introduce los kilómetros para conocer el precio estimado.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Service Type Selection */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-foreground mb-4 text-center">
              Selecciona el tipo de servicio <span className="text-primary">*</span>
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SERVICE_TYPES.map((service) => {
                const Icon = service.icon
                const isSelected = selectedService === service.id
                return (
                  <button
                    key={service.id}
                    onClick={() => setSelectedService(service.id)}
                    className={cn(
                      "relative glass rounded-2xl p-6 text-left transition-all duration-300 border-2",
                      isSelected
                        ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                        : "border-transparent hover:border-primary/30 hover:bg-primary/5"
                    )}
                  >
                    {isSelected && (
                      <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <Check className="w-4 h-4 text-primary-foreground" />
                      </div>
                    )}
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                      isSelected ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                    )}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-foreground mb-1">{service.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{service.description}</p>
                    <div className="space-y-1 mb-4">
                      {service.includes.map((item, idx) => (
                        <p key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-0.5">•</span>
                          {item}
                        </p>
                      ))}
                    </div>
                    <div className="pt-3 border-t border-border/50">
                      <p className="text-xs text-muted-foreground">Arranque de grúa</p>
                      <p className="text-xl font-bold text-primary">{service.price} EUR</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="glass rounded-3xl p-8 md:p-10">
            {/* Price Info */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Euro className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Precio por kilómetro</p>
                <p className="text-2xl font-bold text-foreground">{PRICE_PER_KM.toFixed(2)} EUR/km</p>
              </div>
            </div>

            {/* Calculator Input */}
            <div className="space-y-6">
              <div>
                <label htmlFor="kilometers" className="block text-sm font-medium text-foreground mb-2">
                  Kilómetros del trayecto
                </label>
                <div className="relative">
                  <Route className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="kilometers"
                    type="number"
                    min="0"
                    step="0.1"
                    placeholder="Ej: 25"
                    value={kilometers}
                    onChange={(e) => setKilometers(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="pl-12 bg-secondary/50 border-border/50 focus:border-primary h-14 text-lg"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">km</span>
                </div>
              </div>

              <Button
                onClick={handleCalculate}
                disabled={!canCalculate}
                size="lg"
                className={cn(
                  "w-full gap-2 py-6 text-lg transition-all",
                  canCalculate 
                    ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                    : "bg-muted text-muted-foreground cursor-not-allowed"
                )}
              >
                <Calculator className="w-5 h-5" />
                {!selectedService 
                  ? "Selecciona un tipo de servicio" 
                  : !kilometers || parseFloat(kilometers) <= 0
                    ? "Introduce los kilómetros"
                    : "Calcular precio"
                }
              </Button>
            </div>

            {/* Result */}
            {totalPrice !== null && selectedServiceData && (
              <div className="mt-8 p-6 rounded-2xl bg-primary/10 border border-primary/20">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-4">Desglose del precio</p>
                  
                  <div className="space-y-2 mb-4 max-w-xs mx-auto">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Arranque ({selectedServiceData.name})</span>
                      <span className="font-medium text-foreground">{selectedServiceData.price.toFixed(2)} EUR</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{kilometers} km × {PRICE_PER_KM.toFixed(2)} EUR</span>
                      <span className="font-medium text-foreground">{(parseFloat(kilometers) * PRICE_PER_KM).toFixed(2)} EUR</span>
                    </div>
                    <div className="border-t border-primary/30 pt-2 mt-2">
                      <div className="flex justify-between">
                        <span className="font-medium text-foreground">Total</span>
                        <span className="text-2xl font-bold text-primary">{totalPrice.toFixed(2)} EUR</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground mt-3">
                    * Precio orientativo. El precio final puede variar según las condiciones del servicio.
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="grid grid-cols-2 gap-3 mt-6">
                  <Button
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                    asChild
                  >
                    <a href="tel:+34657048505">
                      <Phone className="w-4 h-4" />
                      Llamar
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-primary/50 text-foreground hover:bg-primary/10 gap-2"
                    asChild
                  >
                    <a href="https://wa.me/34657048505" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
