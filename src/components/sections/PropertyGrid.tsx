import * as React from "react"
import Image from "next/image"
import { Container } from "@/components/ui/Container"
import { SectionWrapper } from "@/components/ui/SectionWrapper"

const PROPERTIES = [
  { id: 1, title: "Modern Glass Villa", price: "$4,500,000", location: "Beverly Hills, CA", beds: 5, baths: 6, sqft: "6,200", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" },
  { id: 2, title: "Oceanfront Penthouse", price: "$8,900,000", location: "Miami, FL", beds: 4, baths: 4.5, sqft: "4,800", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" },
  { id: 3, title: "Architectural Estate", price: "$12,400,000", location: "Aspen, CO", beds: 6, baths: 8, sqft: "10,500", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80" },
  { id: 4, title: "Historic Mansion", price: "$15,000,000", location: "Greenwich, CT", beds: 8, baths: 10, sqft: "14,000", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" },
  { id: 5, title: "Skyline Dual-Level", price: "$6,200,000", location: "New York, NY", beds: 3, baths: 3.5, sqft: "3,200", image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80" },
  { id: 6, title: "Desert Oasis Resort", price: "$3,800,000", location: "Scottsdale, AZ", beds: 4, baths: 5, sqft: "5,400", image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80" },
]

export function PropertyGrid() {
  return (
    <SectionWrapper id="properties">
      <Container>
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-[40px] font-semibold text-primary-900 mb-4 tracking-tight">Latest Listings</h2>
            <p className="text-gray-600">Explore the most recently added luxury properties.</p>
          </div>
          <button className="hidden md:block text-primary-900 font-medium border-b border-primary-900 pb-1">
            View All Properties
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROPERTIES.map((prop) => (
            <div key={prop.id} className="rounded-[20px] bg-white shadow-soft-md overflow-hidden group cursor-pointer transition-transform duration-300 hover:scale-[1.02]">
              <div className="relative h-[220px] w-full overflow-hidden">
                <Image
                  src={prop.image}
                  alt={prop.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white rounded-full px-3 py-1 text-xs font-semibold text-primary-900">
                  For Sale
                </div>
              </div>
              <div className="p-5">
                <div className="text-xl font-bold text-primary-900 mb-1">{prop.price}</div>
                <h3 className="text-[16px] md:text-[18px] font-medium text-gray-900 mb-2">{prop.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{prop.location}</p>
                <div className="flex items-center gap-4 text-sm text-gray-600 border-t border-gray-100 pt-4">
                  <span>{prop.beds} Beds</span>
                  <span>{prop.baths} Baths</span>
                  <span>{prop.sqft} sqft</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  )
}
