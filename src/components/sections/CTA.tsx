import * as React from "react"
import Image from "next/image"
import { Container } from "@/components/ui/Container"
import { SectionWrapper } from "@/components/ui/SectionWrapper"

export function CTA() {
  return (
    <SectionWrapper id="contact" className="py-0 md:py-0 lg:py-0 mt-12 md:mt-24">
      <div className="relative h-[500px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1512914890251-2f96a9b0bbe2?auto=format&fit=crop&w=2850&q=80"
            alt="Luxury Home at Dusk"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-primary-900/80" />
        </div>
        <Container className="relative z-10 text-center max-w-2xl">
          <h2 className="text-4xl md:text-[56px] font-semibold text-white mb-6 tracking-tight leading-tight">
            Ready to find your dream home?
          </h2>
          <p className="text-white/80 text-lg mb-10">
            Contact our dedicated team of luxury real estate experts to begin your curated property search today.
          </p>
          <button className="bg-white text-black px-8 py-4 rounded-full font-medium text-lg hover:scale-[1.02] transition-transform duration-300">
            Contact Us Today
          </button>
        </Container>
      </div>
    </SectionWrapper>
  )
}
