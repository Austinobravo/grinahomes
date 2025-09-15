"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Link from "next/link";
import { Star } from "lucide-react";

import Image from "next/image";
import WishlistForm from "./WishlistForm";

export default function PropertyCarousel({ propertyWithImages }: { propertyWithImages: any[] }) {
  return (
    <div className="lg:w-3/4">
      {propertyWithImages.length >= 1 ? (
        <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
          {propertyWithImages.map((item: any, index: number) => {
            const images: string[] = (item.imageUrls?.length ? item.imageUrls : ["/bg1.jpg"]).slice(0, 5);

            return (
              <SwiperSlide key={item.uuid} className="rounded-4xl">
                <div className=" rounded-4xl bg-white flex flex-col">
                  <div className="relative">
                    <div className="absolute right-3 top-3 z-20">
                      <WishlistForm property={item} />
                    </div>

                    <Swiper
                      modules={[Pagination, Autoplay]}
                      slidesPerView={1}
                      loop
                      autoplay={{ delay: 2500, disableOnInteraction: false }}
                      pagination={{ clickable: true }}
                      className="h-60 w-full"
                    >
                      {images.map((url, idx) => (
                        <SwiperSlide key={`${item.uuid}-${idx}`}>
                          <Image
                            src={url}
                            alt={`${item.title || "Property"} image ${idx + 1}`}
                            className="w-full h-60 rounded-t-4xl object-cover"
                            priority
                            width={500}
                            height={200}
                          />
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>

                  <Link href={`/property/${item.uuid}`} className="p-4">
                    <div className="flex justify-between gap-1 items-center">
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <div className="flex gap-1 items-center">
                        <Star
                          size={18}
                          className={`${item.stars >= 1 ? "text-[#FD890B]" : "text-black/20"}`}
                          fill={`${item.stars >= 1 ? "#FD890B" : "none"}`}
                        />
                        <span className="font-lato text-sm">{item.stars}</span>
                      </div>
                    </div>
                    <div className="flex justify-between gap-1 items-center mt-1">
                      <h4 className="font-lato text-sm">{item.address}</h4>
                      <div>
                        <span className="font-semibold">{item.cost.toLocaleString()}</span>
                        <span className="font-lato text-sm">/night</span>
                      </div>
                    </div>
                  </Link>
                </div>
              </SwiperSlide>
            );
          })}
        </div>
      ) : (
        <div className="font-lato flex flex-col justify-center items-center bg-[#F3F3F3] rounded-2xl space-y-4 py-20 w-full">
          <p className="max-w-sm text-center">No properties fit this search yet.</p>
        </div>
      )}

    </div>
  );
}
