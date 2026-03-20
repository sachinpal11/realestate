import * as React from "react"
import { ArrowRight, Home } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionWrapper } from "@/components/ui/SectionWrapper"

export function MapSection() {
  return (
    <SectionWrapper id="locations" className="bg-[#f9fafb] py-24">
      <Container className="max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* LEFT SIDE: MAP */}
          <div className="relative h-[400px] md:h-[500px] rounded-[32px] overflow-hidden shadow-soft-sm bg-gray-200">
            {/* Base Map Image */}
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80"
              alt="Map Background"
              className="absolute inset-0 w-full h-full object-cover opacity-70 grayscale contrast-125"
            />
            {/* The image from Unsplash is a globe/map, but we filter it to look more like a street map container */}
            <div className="absolute inset-0 bg-white/40 mix-blend-overlay"></div>

            {/* Custom Interactive Map Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              
              {/* Outer Glow / Ripple Effect (optional for aesthetics) */}
              <div className="absolute w-20 h-20 bg-[#a3e635]/20 rounded-full animate-ping pointer-events-none"></div>

              {/* Pin Circle */}
              <div className="relative z-10 w-[72px] h-[72px] rounded-full bg-white border-[6px] border-[#a3e635] flex items-center justify-center shadow-lg">
                <Home className="w-8 h-8 text-[#ea4335]" fill="currentColor" strokeWidth={1} />
                
                {/* Carrot Pointing Down */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-t-[10px] border-l-transparent border-r-transparent border-t-[#a3e635]"></div>
              </div>

              {/* Floating Label */}
              <div className="relative z-20 mt-4 bg-[#a3e635] text-black font-medium text-[15px] px-5 py-2 rounded-full shadow-lg whitespace-nowrap flex items-center gap-1.5 transition-transform hover:-translate-y-1 cursor-pointer">
                Dream Home <span className="text-lg leading-none">😊</span>
              </div>
              
            </div>
          </div>
          
          {/* RIGHT SIDE: CONTENT */}
          <div className="flex flex-col">
            <h2 className="text-4xl md:text-[52px] font-medium text-black mb-6 leading-[1.15] max-w-[500px]">
              Discover Properties with the Best Value
            </h2>
            <p className="text-gray-500 text-[16px] md:text-[18px] leading-relaxed mb-10 max-w-[480px]">
              From minimalist interiors to compact solutions, small spaces inspire big ideas, proving that you don't need much room.
            </p>
            <div>
              <button className="bg-black text-white px-8 py-4 rounded-full text-[15px] font-medium flex items-center gap-2 hover:bg-gray-800 hover:-translate-y-0.5 transition-all shadow-md">
                Find Nearest Properties <ArrowRight size={18} strokeWidth={2} />
              </button>
            </div>
          </div>
          
        </div>
      </Container>
    </SectionWrapper>
  )
}
