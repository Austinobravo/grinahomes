"use client"

import { useState, useMemo } from "react"
import PropertyCard from "./property-card"
import FilterPanel from "./filter-panel"
import { properties } from "@/lib/property-data"

export default function PropertyGallery() {
  const [filters, setFilters] = useState({
    searchQuery: "",
    minPrice: 0,
    maxPrice: 1000000,
    propertyType: "all",
  })

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch =
        property.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        property.location.toLowerCase().includes(filters.searchQuery.toLowerCase())
      const matchesPrice = property.price >= filters.minPrice && property.price <= filters.maxPrice
      const matchesType = filters.propertyType === "all" || property.type === filters.propertyType

      return matchesSearch && matchesPrice && matchesType
    })
  }, [filters])

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12 animate-slide-up">
        <h2 className="text-4xl font-bold mb-2">Featured Properties</h2>
        <p className="text-muted-foreground">Browse our collection of stunning homes and properties</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filter Panel */}
        <div className="lg:col-span-1 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <FilterPanel filters={filters} setFilters={setFilters} />
        </div>

        {/* Properties Grid */}
        <div className="lg:col-span-3">
          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProperties.map((property, index) => (
                <div key={property.id} style={{ animationDelay: `${index * 0.1}s` }} className="animate-scale-in">
                  <PropertyCard property={property} />
                </div>
              ))}
            </div>
          ) : (
            <div className="col-span-full text-center py-12 animate-scale-in">
              <p className="text-lg text-muted-foreground">No properties found. Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
