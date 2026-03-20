"use client"
import * as React from "react"
import { Container } from "@/components/ui/Container"
import { motion } from "framer-motion"

const STATS = [
  { value: "100%", label: "Satisfactions Clients" },
  { value: "500+", label: "Property sells" },
  { value: "150+", label: "Countries & Cities" },
  { value: "2,00+", label: "Positive reviews" },
]

export function Stats() {
  return (
    <section className="py-12 md:py-16 bg-[#f7f7f7]">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 items-center text-center">

          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`flex flex-col items-center justify-center py-6 relative`}
            >
              {/* Vertical Divider */}
              {idx !== 0 && (
                <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-12 w-[1px] bg-gray-300" />
              )}

              {/* Number */}
              <span className="text-[48px] md:text-[56px] font-semibold text-black leading-none">
                {stat.value}
              </span>

              {/* Label */}
              <span className="mt-2 text-gray-500 text-sm md:text-base">
                {stat.label}
              </span>
            </motion.div>
          ))}

        </div>
      </Container>
    </section>
  )
}