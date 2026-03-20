"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, ChevronUp } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionWrapper } from "@/components/ui/SectionWrapper"

const FAQS = [
  {
    id: 1,
    question: "What types of properties do you sell?",
    answer: "We specialize in residential, commercial, and luxury properties, offering a wide range of options to suit every buyer's needs and preferences. We connect you with trusted lenders offering competitive mortgage options and financial advice. We arrange private showings for you to visit and evaluate properties before making a decision. Properties range across different price points, catering to various budgets and investment goals.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    question: "How do I know if a property is a good investment?",
    answer: "Our experts provide extensive market analysis, historical data, and projected growth for all our listings. Location, community development plans, and property condition are all factored into our investment grade ratings.",
    image: null
  },
  {
    id: 3,
    question: "Do I need to hire a real estate agent?",
    answer: "While it is not legally required, a dedicated agent ensures that negotiations, paperwork, and legal compliance are handled expertly, protecting your long-term interests and privacy.",
    image: null
  },
  {
    id: 4,
    question: "What's the process for buying a property?",
    answer: "The process begins with a confidential consultation to understand your requirements, followed by curated showings. Once you select a property, our team manages the offer, negotiation, due diligence, and closing process.",
    image: null
  },
  {
    id: 5,
    question: "Can I tour a property before purchasing?",
    answer: "Absolutely. We arrange highly private, exclusive tours for prospective buyers. Virtual reality walk-throughs are also available for our international clients.",
    image: null
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0) // Default first open

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <SectionWrapper id="faq" className="bg-white py-24">
      <Container className="max-w-7xl">

        {/* TOP HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <h2 className="text-4xl md:text-5xl font-medium text-black leading-tight max-w-[400px]">
            Frequently asked<br className="hidden md:block" /> questions
          </h2>
          <p className="text-gray-500 text-[15px] leading-relaxed max-w-md">
            Our experts guide you in making informed investment decisions based on market insights. We offer residential, commercial, and luxury properties tailored to different preferences and budgets.
          </p>
        </div>

        {/* ACCORDION LIST */}
        <div className="flex flex-col gap-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx

            return (
              <div
                key={faq.id}
                className={`border border-gray-200 rounded-2xl overflow-hidden transition-colors duration-300 ${isOpen ? 'bg-white' : 'bg-white hover:border-gray-300'}`}
              >
                <button
                  className="w-full flex justify-between items-center px-6 py-5 text-left bg-transparent cursor-pointer"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={isOpen}
                >
                  <span className="text-[18px] md:text-[20px] font-medium text-gray-800 pr-8">
                    {faq.question}
                  </span>
                  <span className="shrink-0 text-gray-400">
                    {isOpen ? <ChevronUp strokeWidth={1.5} size={24} /> : <ChevronDown strokeWidth={1.5} size={24} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2">
                        <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
                          <p className="text-gray-600 text-[15px] leading-relaxed flex-1">
                            {faq.answer}
                          </p>
                          {faq.image && (
                            <div className="w-full md:w-[280px] h-[160px] flex-shrink-0 cursor-pointer overflow-hidden rounded-xl">
                              <img
                                src={faq.image}
                                alt="FAQ relevant image"
                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

      </Container>
    </SectionWrapper>
  )
}
