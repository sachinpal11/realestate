import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/sections/Hero"
import { FeaturedSection } from "@/components/sections/FeaturedSection"
import { Stats } from "@/components/sections/Stats"
import { PropertyGrid } from "@/components/sections/PropertyGrid"
import { MapSection } from "@/components/sections/MapSection"
import { FAQ } from "@/components/sections/FAQ"
import { Testimonials } from "@/components/sections/Testimonials"
import { CTA } from "@/components/sections/CTA"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedSection />
      <Stats />
      <PropertyGrid />
      <MapSection />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
