import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Stats } from "@/components/stats"
import { PriceCalculator } from "@/components/price-calculator"
import { Contact } from "@/components/contact"
import { Location } from "@/components/location"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Stats />
      <PriceCalculator />
      <Contact />
      <Location />
      <Footer />
    </main>
  )
}
