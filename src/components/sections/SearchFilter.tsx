"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, MapPin, Home, ChevronDown } from "lucide-react"

// Custom Hook to handle click outside
function useOnClickOutside<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  handler: (event: MouseEvent | TouchEvent) => void
) {
  React.useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) {
        return
      }
      handler(event)
    }
    document.addEventListener("mousedown", listener)
    document.addEventListener("touchstart", listener)
    return () => {
      document.removeEventListener("mousedown", listener)
      document.removeEventListener("touchstart", listener)
    }
  }, [ref, handler])
}

// Reusable Custom Dropdown Component
function CustomDropdown({
  icon: Icon,
  placeholder,
  options,
  value,
  onChange,
}: {
  icon: React.ReactNode
  placeholder: string
  options: { value: string; label: string }[]
  value: string
  onChange: (value: string) => void
}) {
  const [isOpen, setIsOpen] = React.useState(false)
  const dropdownRef = React.useRef<HTMLDivElement>(null)

  useOnClickOutside(dropdownRef, () => setIsOpen(false))

  const selectedOption = options.find((opt) => opt.value === value)
  const displayText = selectedOption ? selectedOption.label : placeholder

  return (
    <div ref={dropdownRef} className="relative flex-1 h-12">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full h-full flex items-center justify-between rounded-xl border px-3 gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-black/5 ${
          isOpen ? "border-black bg-gray-50 hover:bg-white" : "border-gray-200 bg-transparent hover:border-gray-300"
        }`}
      >
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="text-gray-400 shrink-0 flex items-center">{Icon}</div>
          <span className={`text-sm truncate ${selectedOption ? "text-gray-900 font-medium" : "text-gray-500"}`}>
            {displayText}
          </span>
        </div>
        <ChevronDown
          size={16}
          className={`text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -5, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-xl z-50 overflow-hidden py-1"
          >
            <div className="flex flex-col max-h-60 overflow-y-auto custom-scrollbar">
              <button
                type="button"
                className={`text-left px-4 py-2.5 text-sm transition-colors ${
                  !value ? "bg-gray-50 font-medium text-gray-900" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
                onClick={() => {
                  onChange("")
                  setIsOpen(false)
                }}
              >
                {placeholder}
              </button>
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`text-left px-4 py-2.5 text-sm transition-colors ${
                    value === option.value
                      ? "bg-gray-50 font-medium text-gray-900"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                  onClick={() => {
                    onChange(option.value)
                    setIsOpen(false)
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const PROPERTY_TYPES = [
  { value: "villa", label: "Luxury Villa" },
  { value: "penthouse", label: "Penthouse" },
  { value: "mansion", label: "Mansion" },
  { value: "apartment", label: "Apartment" },
]

const PRICE_RANGES = [
  { value: "1-5", label: "1M - 5M" },
  { value: "5-10", label: "5M - 10M" },
  { value: "10-25", label: "10M - 25M" },
  { value: "25+", label: "25M+" },
]

export function SearchFilter() {
  const [propertyType, setPropertyType] = React.useState("")
  const [priceRange, setPriceRange] = React.useState("")
  const [location, setLocation] = React.useState("")

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="bg-white rounded-[24px] shadow-soft-lg p-6 mt-8 max-w-4xl"
    >
      <div className="flex flex-col md:flex-row gap-4">
        {/* Location Input */}
        <div className="flex-1 flex items-center h-12 rounded-xl border border-gray-200 px-3 gap-2 focus-within:border-black focus-within:bg-gray-50/50 transition-colors">
          <MapPin className="text-gray-400 shrink-0" size={20} />
          <input 
            type="text" 
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location, Zip, or Neighborhood" 
            className="w-full h-full outline-none text-gray-900 font-medium placeholder:text-gray-500 placeholder:font-normal bg-transparent text-sm"
          />
        </div>
        
        {/* Property Type Custom Dropdown */}
        <CustomDropdown
          icon={<Home size={20} />}
          placeholder="Property Type"
          options={PROPERTY_TYPES}
          value={propertyType}
          onChange={setPropertyType}
        />

        {/* Price Range Custom Dropdown */}
        <CustomDropdown
          icon={<span className="font-medium text-[15px] pl-1 h-5 flex items-center justify-center -translate-y-[1px]">$</span>}
          placeholder="Price Range"
          options={PRICE_RANGES}
          value={priceRange}
          onChange={setPriceRange}
        />

        {/* Search Button */}
        <button className="bg-black text-white rounded-full h-12 px-6 flex items-center justify-center gap-2 font-medium transition-transform hover:-translate-y-0.5 shadow-md hover:shadow-lg md:w-auto w-full shrink-0">
          <Search size={18} strokeWidth={2.5} />
          <span>Search</span>
        </button>
      </div>
    </motion.div>
  )
}
