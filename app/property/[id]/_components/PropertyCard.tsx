"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Heart, Share2, MapPin, Bed, Bath, Maximize2, Zap } from "lucide-react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Zoom } from "swiper/modules"
import { properties } from "@/lib/property-data"

const PropertyCard = ({id}: {id:string}) => {
  const property = properties.find((p) => p.id === id)
  const [isLiked, setIsLiked] = useState(false)
  const [zoom, setZoom] = useState(1)
  
   if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Property not found</h1>
          <Link href="/" className="text-primary hover:text-primary/80">
            Back to listings
          </Link>
        </div>
      </div>
    )
  }
  const images = property.images || [property.image]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Gallery */}
        <div className="mb-8 animate-scale-in">
          <div className="relative w-full h-96 md:h-screen rounded-2xl overflow-hidden bg-muted border border-border shadow-lg">
            <Swiper
              modules={[Navigation, Pagination, Zoom]}
              zoom
              navigation
              pagination={{ clickable: true }}
              className="h-full"
            >
              {images.map((img, idx) => (
                <SwiperSlide key={idx} zoom>
                  <div className="relative w-full h-full cursor-zoom-in">
                    <Image
                      src={img || "/placeholder.svg"}
                      alt={`${property.name} - Image ${idx + 1}`}
                      fill
                      className="object-cover"
                      priority={idx === 0}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Action Buttons */}
            <div className="absolute top-6 right-6 flex gap-3 z-10">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl"
              >
                <Heart size={24} className={`${isLiked ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
              </button>
              <button className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl">
                <Share2 size={24} className="text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8 animate-slide-up">
            {/* Header Info */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-foreground mb-2">{property.name}</h1>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin size={18} className="text-primary" />
                    <p>{property.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold text-primary">${(property.price / 1000000).toFixed(2)}M</p>
                  <p className="text-sm text-muted-foreground">Asking Price</p>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
                <div className="flex items-center gap-2 mb-2">
                  <Bed size={20} className="text-primary" />
                  <p className="text-2xl font-bold text-foreground">{property.beds}</p>
                </div>
                <p className="text-sm text-muted-foreground">Bedrooms</p>
              </div>
              <div className="p-4 bg-secondary/10 rounded-xl border border-secondary/20">
                <div className="flex items-center gap-2 mb-2">
                  <Bath size={20} className="text-secondary" />
                  <p className="text-2xl font-bold text-foreground">{property.baths}</p>
                </div>
                <p className="text-sm text-muted-foreground">Bathrooms</p>
              </div>
              <div className="p-4 bg-accent/10 rounded-xl border border-accent/20">
                <div className="flex items-center gap-2 mb-2">
                  <Maximize2 size={20} className="text-accent" />
                  <p className="text-2xl font-bold text-foreground">{property.sqft}</p>
                </div>
                <p className="text-sm text-muted-foreground">Square Feet</p>
              </div>
              <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={20} className="text-primary" />
                  <p className="text-2xl font-bold text-foreground capitalize">{property.type}</p>
                </div>
                <p className="text-sm text-muted-foreground">Property Type</p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">About this property</h2>
              <p className="text-muted-foreground leading-relaxed">
                Welcome to this stunning {property.type} located in the heart of {property.location}. This beautiful
                home features {property.beds} spacious bedrooms and {property.baths} luxurious bathrooms across{" "}
                {property.sqft} square feet of elegantly designed living space.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With premium finishes, modern amenities, and a perfect blend of comfort and style, this property is an
                ideal choice for families and professionals alike. The property showcases exceptional architecture with
                carefully curated details throughout.
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-foreground">Key Highlights</h3>
              <ul className="grid grid-cols-2 gap-3">
                {[
                  "Modern architecture",
                  "Open floor plan",
                  "Energy efficient",
                  "Smart home features",
                  "Hardwood flooring",
                  "Updated kitchen",
                  "Spacious master suite",
                  "Outdoor entertainment",
                ].map((highlight, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            {/* Contact Card */}
            <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-6 text-white space-y-4 shadow-lg">
              <h3 className="text-xl font-bold">Interested in this property?</h3>
              <p className="text-sm opacity-90">Get in touch with our expert agents today</p>

              <form className="space-y-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-2 rounded-lg bg-white/20 placeholder-white/60 text-white outline-none focus:ring-2 focus:ring-white/50 transition-all"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-2 rounded-lg bg-white/20 placeholder-white/60 text-white outline-none focus:ring-2 focus:ring-white/50 transition-all"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-2 rounded-lg bg-white/20 placeholder-white/60 text-white outline-none focus:ring-2 focus:ring-white/50 transition-all"
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-white text-primary font-bold rounded-lg hover:bg-white/90 transition-colors"
                >
                  Request Information
                </button>
              </form>
            </div>

            {/* Agent Card */}
            <div className="bg-card rounded-2xl p-6 border border-border space-y-4 shadow-sm">
              <h4 className="font-bold text-foreground">Your Real Estate Agent</h4>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full" />
                <div>
                  <p className="font-semibold text-foreground">Sarah Johnson</p>
                  <p className="text-sm text-muted-foreground">Licensed Agent</p>
                </div>
              </div>
              <div className="space-y-2 pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">📞 +1 (555) 987-6543</p>
                <p className="text-sm text-muted-foreground">✉️ sarah@grinahomes.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

export default PropertyCard