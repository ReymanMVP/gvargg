"use client"

import { useState } from "react"
import { Calculator, Route, Euro, Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const PRICE_PER_KM = 1.20

export function PriceCalculator() {
  const [kilometers, setKilometers] = useState<string>("")
  const [totalPrice, setTotalPrice] = useState<number | null>(null)

  const handleCalculate = () => {
    const km = parseFloat(kilometers)
    if (!isNaN(km) && km > 0) {
      setTotalPrice(km * PRICE_PER_KM)
    } else {
      setTotalPrice(null)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCalculate()
    }
  }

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
            Introduce los kilómetros de tu trayecto y conoce el precio estimado de forma inmediata.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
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
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2 py-6 text-lg"
              >
                <Calculator className="w-5 h-5" />
                Calcular precio
              </Button>
            </div>

            {/* Result */}
            {totalPrice !== null && (
              <div className="mt-8 p-6 rounded-2xl bg-primary/10 border border-primary/20">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-2">Precio estimado para {kilometers} km</p>
                  <p className="text-4xl md:text-5xl font-bold text-primary">
                    {totalPrice.toFixed(2)} EUR
                  </p>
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
