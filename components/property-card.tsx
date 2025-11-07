"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Heart, MapPin, Bed, Bath, Maximize2 } from "lucide-react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"

interface Property {
  id: string
  name: string
  location: string
  price: number
  image: string
  images?: string[]
  beds: number
  baths: number
  sqft: number
  type: string
}

export default function PropertyCard({ property }: { property: Property }) {
  const [isLiked, setIsLiked] = useState(false)
  const images = property.images || [property.image]

  return (
    <Link href={`/property/${property.id}`}>
      <div className="group h-full cursor-pointer">
        <div className="relative overflow-hidden rounded-xl bg-muted border border-border transition-all duration-300 hover:border-primary hover:shadow-xl">
          {/* Image Carousel */}
          <div className="relative w-full h-64 overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              navigation={false}
              className="h-full"
            >
              {images.map((img, idx) => (
                <SwiperSlide key={idx} className="w-full h-full">
                  <div className="relative w-full h-full bg-muted animate-shimmer">
                    <Image
                      src={img || "/placeholder.svg"}
                      alt={`${property.name} - Image ${idx + 1}`}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Price Badge */}
            <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full font-bold text-lg shadow-lg">
              ${(property.price / 1000).toFixed(0)}K
            </div>

            {/* Like Button */}
            <button
              onClick={(e) => {
                e.preventDefault()
                setIsLiked(!isLiked)
              }}
              className="absolute top-4 right-4 p-2 bg-white rounded-full hover:scale-110 transition-transform shadow-lg"
            >
              <Heart size={20} className={`${isLiked ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
            </button>
          </div>

          {/* Content */}
          <div className="p-5 space-y-4">
            {/* Title */}
            <div>
              <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
                {property.name}
              </h3>
              <div className="flex items-center gap-2 text-muted-foreground mt-1">
                <MapPin size={16} className="flex-shrink-0 text-secondary" />
                <p className="text-sm line-clamp-1">{property.location}</p>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-border">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-foreground font-semibold">
                  <Bed size={16} className="text-primary" />
                  {property.beds}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Beds</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-foreground font-semibold">
                  <Bath size={16} className="text-secondary" />
                  {property.baths}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Baths</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-foreground font-semibold">
                  <Maximize2 size={16} className="text-accent" />
                  {property.sqft}
                </div>
                <p className="text-xs text-muted-foreground mt-1">sqft</p>
              </div>
            </div>

            {/* CTA */}
            <button className="w-full py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors mt-2 group-hover:shadow-lg">
              View Details
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
