"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Container } from "@/components/ui/Container"
import { SectionWrapper } from "@/components/ui/SectionWrapper"
import { ArrowLeft, ArrowRight } from "lucide-react"

const TESTIMONIALS = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
    quote: "Working with this team was a pleasure. They understood our vision and helped us find a property that exceeded our expectations. We couldn't have done it without them!",
    name: "Sajibur Rahman",
    role: "UI UX Designer",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    quote: "The level of professionalism and dedication to finding the perfect match for our needs was truly outstanding. I highly recommend their services to anyone looking for a luxury home.",
    name: "Emily Chen",
    role: "Tech Entrepreneur",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    quote: "From start to finish, the experience was seamless. Their deep knowledge of the market and negotiation skills ensured we got the best possible deal on our new estate.",
    name: "Michael Torres",
    role: "Investment Banker",
  },
]

const AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const currentTestimonial = TESTIMONIALS[currentIndex]

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  return (
    <SectionWrapper id="testimonials" className="bg-white py-20 px-4 md:px-0">
      <Container>
        {/* TOP HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <h2 className="text-4xl md:text-[56px] font-medium text-black leading-[1.1] max-w-[500px]">
            What our clients say about us
          </h2>

          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {AVATARS.map((src, i) => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-white overflow-hidden relative shadow-sm">
                  <img src={src} alt="Client" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <span className="text-black font-medium leading-tight text-lg">More than 500+</span>
              <span className="text-gray-500 text-sm leading-tight">Client Reviews</span>
            </div>
          </div>
        </div>

        {/* MIDDLE SLIDER SECTION */}
        <div className="relative flex items-center justify-center mb-12 py-8">

          {/* Left Arrow (Desktop, absolute) */}
          <button
            onClick={handlePrev}
            className="hidden md:flex absolute left-[-20px] lg:left-0 xl:-left-8 z-10 w-12 h-12 rounded-full border border-gray-200 items-center justify-center text-gray-500 hover:border-black hover:text-black transition bg-white"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
          </button>

          {/* Testimonial Content Wrapper */}
          <div className="w-full max-w-6xl md:px-16 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col md:flex-row shadow-sm gap-0 mx-auto rounded-[32px] overflow-hidden bg-[#fafafa]"
              >
                {/* Left Image */}
                <div className="w-full md:w-[45%] lg:w-[40%] bg-white p-4">
                  <div className="w-full h-[350px] md:h-full min-h-[400px] rounded-[24px] overflow-hidden relative">
                    <img
                      src={currentTestimonial.image}
                      alt={currentTestimonial.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Right Content */}
                <div className="w-full md:w-[55%] lg:w-[60%] bg-[#fafafa] p-10 md:p-14 lg:p-20 flex flex-col justify-center rounded-r-[32px]">
                  {/* Large Quote Mark */}
                  <div className="text-[120px] leading-[0.5] font-serif text-[#a3e635] mb-8">
                    “
                  </div>
                  <p className="text-[22px] md:text-[26px] text-[#2c3e50] font-medium leading-[1.6] mb-12">
                    {currentTestimonial.quote}
                  </p>

                  <div className="mt-auto">
                    <h4 className="text-black font-semibold text-xl mb-1">{currentTestimonial.name}</h4>
                    <p className="text-gray-500 text-sm">{currentTestimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Arrow (Desktop, absolute) */}
          <button
            onClick={handleNext}
            className="hidden md:flex absolute right-[-20px] lg:right-0 xl:-right-8 z-10 w-12 h-12 rounded-full border border-gray-200 items-center justify-center text-gray-500 hover:border-black hover:text-black transition bg-white"
          >
            <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
          </button>

        </div>

        {/* BOTTOM PAGINATION & MOBILE ARROWS */}
        <div className="flex flex-col items-center gap-6">
          {/* Mobile Arrows */}
          <div className="flex md:hidden items-center gap-4">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition"
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition"
            >
              <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`transition-all duration-300 rounded-full ${i === currentIndex ? "w-8 h-2 bg-[#a3e635]" : "w-2 h-2 bg-gray-300"
                  }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

      </Container>
    </SectionWrapper>
  )
}
