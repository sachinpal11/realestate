"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Container } from "@/components/ui/Container"
import { SectionWrapper } from "@/components/ui/SectionWrapper"

const FEATURED_PROPERTIES = [
  {
    id: 1,
    mainImage: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=200",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=200",
    ],
    title: "Big things can happen in small spaces.",
    description: "With thoughtful design and smart organization, you can maximize every inch, making room for creativity.",
    price: "$256K",
    propertyImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    bottomText: "Whether it's creating a cozy corner for relaxation or transforming a small area into a workspace.",
  },
  {
    id: 2,
    mainImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=200",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=200",
    ],
    title: "Tranquil retreat in the heart of nature.",
    description: "A perfect blend of rustic charm and modern amenities, surrounded by lush landscapes.",
    price: "$420K",
    propertyImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    bottomText: "Escape the city bustle and embrace sustainable living in your private sanctuary.",
  },
  {
    id: 3,
    mainImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=200",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=200",
    ],
    title: "Modern luxury with breathtaking views.",
    description: "Experience the pinnacle of sophisticated living with expansive windows and premium finishes throughout.",
    price: "$850K",
    propertyImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    bottomText: "Discover unparalleled comfort and elegance in every room of this magnificent estate.",
  },
]

export function FeaturedSection() {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const currentProperty = FEATURED_PROPERTIES[currentIndex]

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % FEATURED_PROPERTIES.length)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + FEATURED_PROPERTIES.length) % FEATURED_PROPERTIES.length)
  }

  return (
    <SectionWrapper id="featured" className="bg-gray-50">
      <Container>
        <div className="flex flex-col md:flex-row mb-20 items-start md:items-center justify-between gap-8">
          {/* LEFT TEXT */}
          <div className="max-w-2xl">
            <h2 className="text-[32px] md:text-[48px] font-semibold text-black leading-tight tracking-tight">
              Your primary home might begin to feel left out.
            </h2>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4 max-w-sm">
            {/* Video Thumbnail */}
            <div className="relative w-20 h-14 rounded-full overflow-hidden flex-shrink-0">
              <img
                src={FEATURED_PROPERTIES[0].mainImage}
                alt="preview"
                className="w-full h-full object-cover"
              />
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center cursor-pointer">
                <div className="bg-white/90 backdrop-blur w-6 h-6 rounded-full flex items-center justify-center shadow">
                  <span className="text-[10px] ml-0.5">▶</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-500 leading-snug">
              Each listing offers unique features, exceptional quality, and prime locations
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT BIG IMAGE */}
          <div className="lg:col-span-7 relative rounded-[24px] overflow-hidden h-[400px] lg:h-[520px] group">
            <AnimatePresence mode="wait">
              <motion.img
                key={`main-${currentProperty.id}`}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                src={currentProperty.mainImage}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Featured main"
              />
            </AnimatePresence>

            {/* Thumbnails */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-white/80 backdrop-blur-md px-3 py-2 rounded-full z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`thumbs-${currentProperty.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-2"
                >
                  {currentProperty.thumbnails.map((thumb, idx) => (
                    <img
                      key={idx}
                      src={thumb}
                      className={`w-10 h-10 rounded-full object-cover border-2 shadow-sm ${idx === 0 ? "border-black" : "border-white"}`}
                      alt={`Thumbnail ${idx + 1}`}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT SIDE (NOW FIXED TO flex-col) */}
          <div className="lg:col-span-5 flex flex-col gap-6 items-stretch">
            <AnimatePresence mode="wait">
              {/* Wrapping both cards in a motion div to animate them entering together securely */}
              <motion.div
                key={`cards-${currentProperty.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-6 h-full"
              >
                {/* TOP CARD */}
                <div className="bg-[#f4f4f4] rounded-[20px] p-8 flex flex-col justify-center text-center flex-1 transition hover:-translate-y-1 duration-300">
                  <h3 className="text-2xl md:text-[28px] font-semibold text-black mb-4 leading-snug">
                    {currentProperty.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {currentProperty.description}
                  </p>

                  <button className="border border-gray-300 px-5 py-2 rounded-full text-sm w-fit mx-auto hover:bg-black hover:text-white transition">
                    Details
                  </button>
                </div>

                {/* PROPERTY CARD */}
                <div className="bg-[#f4f4f4] rounded-[20px] p-4 flex flex-col flex-1 transition hover:-translate-y-1 duration-300">
                  <div className="rounded-[16px] overflow-hidden mb-4">
                    <img
                      src={currentProperty.propertyImage}
                      className="w-full h-[160px] object-cover"
                      alt="Property Preview"
                    />
                  </div>

                  <p className="text-gray-700 text-sm mb-3 text-center">
                    Pricing Start at <span className="font-semibold">{currentProperty.price}</span>
                  </p>

                  <button className="bg-black text-white w-full py-3 rounded-full text-sm flex items-center justify-center gap-2 hover:opacity-90 transition">
                    Explore Properties →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* BOTTOM TEXT + ARROWS */}
          <div className="lg:col-span-12 flex items-center justify-between mt-2">
            <AnimatePresence mode="wait">
              <motion.p
                key={`footer-${currentProperty.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="text-gray-500 text-sm max-w-md"
              >
                {currentProperty.bottomText}
              </motion.p>
            </AnimatePresence>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer"
              >
                ←
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  )
}
