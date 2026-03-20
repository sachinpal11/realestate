import * as React from "react"
import Link from "next/link"
import { Container } from "@/components/ui/Container"

export function Footer() {
  return (
    <footer className="bg-[#f9fafb] pt-24 pb-6">
      <Container className="max-w-7xl">

        {/* TIER 1: HEADER & CONTACT INFO */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-10">
          <h2 className="text-4xl md:text-[56px] font-medium text-[#2b2b2b] leading-[1.1] max-w-[600px] tracking-tight">
            Discover Nature's Wonders <br className="hidden md:block" /> with Expert Guidance
          </h2>

          <div className="text-[17px] text-[#2b2b2b] leading-[1.6]">
            <p className="mb-4">
              12345, Lucknow, Uttar Pradesh, <br />
              India.
            </p>
            <p className="font-medium">
              (+91)839-849-8483
            </p>
          </div>
        </div>

        {/* TIER 2: NAVIGATION LINKS & LOGO */}
        <div className="border-y border-gray-200 py-8 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0 relative">

            {/* Left Links */}
            <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 md:w-1/3">
              <Link href="/" className="text-[15px] text-[#2b2b2b] hover:text-black font-medium transition-colors">Home</Link>
              <Link href="#about" className="text-[15px] text-[#2b2b2b] hover:text-black font-medium transition-colors">About</Link>
              <Link href="#properties" className="text-[15px] text-[#2b2b2b] hover:text-black font-medium transition-colors">Properties</Link>
              <Link href="#services" className="text-[15px] text-[#2b2b2b] hover:text-black font-medium transition-colors">Services</Link>
            </div>

            {/* Center Logo */}
            <div className="md:w-1/3 flex justify-center">
              <Link href="/" className="text-2xl font-semibold text-black tracking-tight">
                Lumina Estates
              </Link>
            </div>

            {/* Right Links */}
            <div className="flex flex-wrap justify-center md:justify-end items-center gap-x-8 gap-y-4 md:w-1/3">
              <Link href="#gallery" className="text-[15px] text-[#2b2b2b] hover:text-black font-medium transition-colors">Gallery</Link>
              <Link href="#faq" className="text-[15px] text-[#2b2b2b] hover:text-black font-medium transition-colors">FAQ</Link>
              <Link href="#pricing" className="text-[15px] text-[#2b2b2b] hover:text-black font-medium transition-colors">Pricing</Link>
              <Link href="#contact" className="text-[15px] text-[#2b2b2b] hover:text-black font-medium transition-colors">Contact</Link>
            </div>

          </div>
        </div>

        {/* TIER 3: LEGAL & COPYRIGHT */}
        <div className="flex flex-col md:flex-row items-center justify-between text-[14px] text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Lumina Estates. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <Link href="#terms" className="hover:text-black transition-colors">Terms & Conditions</Link>
            <span>|</span>
            <Link href="#privacy" className="hover:text-black transition-colors">Privacy Policy</Link>
          </div>
        </div>

      </Container>
    </footer>
  )
}
