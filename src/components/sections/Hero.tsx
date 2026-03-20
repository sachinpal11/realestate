"use client"
import * as React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Container } from "@/components/ui/Container"
import { SearchFilter } from "./SearchFilter"

export function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center pt-20">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2850&q=80"
          alt="Luxury Mansion Exterior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      <Container className="relative z-10 w-full mt-12 md:mt-24">
        <div className="max-w-[600px]">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-[40px] md:text-[56px] leading-[1.1] font-semibold text-white mb-6"
          >
            Discover Your Next Premium Property
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="text-white/80 text-base md:text-lg mb-8 max-w-lg"
          >
            Explore an exclusive collection of luxury estates, penthouses, and modern villas designed for the discerning buyer.
          </motion.p>
        </div>
        
        <SearchFilter />
      </Container>
    </section>
  )
}
