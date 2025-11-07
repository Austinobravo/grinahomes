"use client"

import { Search } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center animate-slide-up">
          <h1 className="text-5xl md:text-6xl font-bold text-balance mb-6">
            Find Your{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Dream Home</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover beautiful properties and find the perfect place to call home with GrinaHomes
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative flex items-center bg-white rounded-full shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <Search className="absolute left-6 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search by location, property type..."
                className="w-full pl-14 pr-6 py-4 text-foreground placeholder-muted-foreground outline-none bg-transparent"
              />
              <button className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition-all">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
