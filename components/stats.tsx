"use client"

import { useEffect, useState, useRef } from "react"

const stats = [
  { value: 15, suffix: "+", label: "Años de Experiencia" },
  { value: 5000, suffix: "+", label: "Servicios Realizados" },
  { value: 15, suffix: " min", label: "Tiempo de Respuesta" },
  { value: 98, suffix: "%", label: "Clientes Satisfechos" },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isVisible, value])

  return (
    <span ref={ref} className="text-4xl sm:text-5xl md:text-6xl font-bold gradient-text">
      {count.toLocaleString("es-ES")}
      {suffix}
    </span>
  )
}

export function Stats() {
  return (
    <section className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="glass rounded-3xl p-8 md:p-12 lg:p-16">
          <div className="text-center mb-12">
            <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
              Nuestros Números
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance">
              La confianza se <span className="gradient-text">demuestra</span> con resultados
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="text-muted-foreground mt-2 text-sm sm:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
