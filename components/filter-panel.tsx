"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

interface FilterPanelProps {
  filters: {
    searchQuery: string
    minPrice: number
    maxPrice: number
    propertyType: string
  }
  setFilters: (filters: any) => void
}

export default function FilterPanel({ filters, setFilters }: FilterPanelProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>("search")

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, searchQuery: e.target.value })
  }

  const handlePriceChange = (type: "min" | "max", value: number) => {
    setFilters({
      ...filters,
      [type === "min" ? "minPrice" : "maxPrice"]: value,
    })
  }

  const handleTypeChange = (type: string) => {
    setFilters({ ...filters, propertyType: type })
  }

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <div className="bg-card rounded-2xl border border-border p-6 sticky top-24 space-y-4 shadow-sm">
      {/* Search Filter */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection("search")}
          className="w-full flex items-center justify-between font-semibold text-foreground hover:text-primary transition-colors"
        >
          <span>Search</span>
          <ChevronDown
            size={20}
            className={`transition-transform ${expandedSection === "search" ? "rotate-180" : ""}`}
          />
        </button>
        {expandedSection === "search" && (
          <input
            type="text"
            placeholder="Location or name..."
            value={filters.searchQuery}
            onChange={handleSearch}
            className="w-full mt-3 px-4 py-2 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground outline-none focus:ring-2 focus:ring-primary transition-all"
          />
        )}
      </div>

      {/* Price Filter */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection("price")}
          className="w-full flex items-center justify-between font-semibold text-foreground hover:text-primary transition-colors"
        >
          <span>Price Range</span>
          <ChevronDown
            size={20}
            className={`transition-transform ${expandedSection === "price" ? "rotate-180" : ""}`}
          />
        </button>
        {expandedSection === "price" && (
          <div className="mt-4 space-y-3">
            <div>
              <label className="text-sm text-muted-foreground">Min Price</label>
              <input
                type="range"
                min="0"
                max="1000000"
                step="50000"
                value={filters.minPrice}
                onChange={(e) => handlePriceChange("min", Number.parseInt(e.target.value))}
                className="w-full accent-primary"
              />
              <p className="text-sm font-semibold text-primary mt-1">${(filters.minPrice / 1000).toFixed(0)}K</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Max Price</label>
              <input
                type="range"
                min="0"
                max="1000000"
                step="50000"
                value={filters.maxPrice}
                onChange={(e) => handlePriceChange("max", Number.parseInt(e.target.value))}
                className="w-full accent-secondary"
              />
              <p className="text-sm font-semibold text-secondary mt-1">${(filters.maxPrice / 1000).toFixed(0)}K</p>
            </div>
          </div>
        )}
      </div>

      {/* Property Type Filter */}
      <div>
        <button
          onClick={() => toggleSection("type")}
          className="w-full flex items-center justify-between font-semibold text-foreground hover:text-primary transition-colors"
        >
          <span>Property Type</span>
          <ChevronDown size={20} className={`transition-transform ${expandedSection === "type" ? "rotate-180" : ""}`} />
        </button>
        {expandedSection === "type" && (
          <div className="mt-4 space-y-2">
            {[
              { value: "all", label: "All Properties" },
              { value: "house", label: "House" },
              { value: "apartment", label: "Apartment" },
              { value: "condo", label: "Condo" },
              { value: "villa", label: "Villa" },
            ].map((type) => (
              <label key={type.value} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="property-type"
                  value={type.value}
                  checked={filters.propertyType === type.value}
                  onChange={() => handleTypeChange(type.value)}
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-foreground group-hover:text-primary transition-colors">{type.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
