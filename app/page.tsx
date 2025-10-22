import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import FilterButton from "./_components/FilterButton";

import Link from "next/link";
import { cache } from "react";
import FilterForm from "./_components/FilterForm";
import PropertyCarousel from "./_components/PropertyCarousel";


// const fetchPropertyData = cache(async () => {
//   try {
//     const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/properties`, {
//       next: { revalidate: 60 },
//     });
//     const result = await response.json();
//     return result.data.properties;
//   } catch (error) {
//     console.error("Error fetching properties:", error);
//     return [];
//   }
// });

const FilterPage = async () => {
  const searchParams = {
    where: "",
    title: "",
    amenities: "AC, Bathtub",
    ratings: "1,2,3"
  }
  const params = await searchParams;

  const where = params?.where || "";
  const title = params?.title?.toLowerCase() || "";
  const selectedAmenities = params?.amenities?.split(",") || [];
  const selectedRatings = params?.ratings?.split(",").map(Number) || [];

//   const properties = await fetchPropertyData();

//   const filteredProperties = properties.filter((prop: {
//     title: string;
//     amenities: any[];
//     ratings: number;
//   }) => {
//     const matchesTitle = title ? prop.title.toLowerCase().includes(title) : true;
//     const matchesAmenities = selectedAmenities.length === 0 || selectedAmenities.every((aid) =>
//       prop.amenities?.some((a) => a.amenityID === aid)
//     );
//     const matchesRatings = selectedRatings.length === 0 || selectedRatings.includes(prop.ratings || 0);
//     return matchesTitle && matchesAmenities && matchesRatings;
//   });


//   const propertyWithImages = await Promise.all(
//   filteredProperties.map(async (property: { images: { imageFileURL: any; }[]; }) => {
//     const imageUrls = (property.images || [])
//       .map((img) => img.imageFileURL)
//       .slice(0, 5);
//     return { 
//       ...property, 
//       imageUrls: imageUrls.length > 0 ? imageUrls : ["/bg1.jpg"] 
//     };
//   })
// );

const data = [
    {
        id: "1",
        images: ['/bg1.jpg', '/bg2.jpg', '/bg4.jpg'],
        title: 'Aurora Luxe Villa',
        location: 'Lekki Phase 1, Lagos, Nigeria.',
        price: '₦120,000',
        ratings: '8.56'
      },
      {
        id: "2",
        images: ['/bg3.jpg', '/bg1.jpg', '/bg4.jpg'],
        title: 'Emerland Villa',
        location: 'Lekki Phase 1, Lagos, Nigeria.',
        price: '₦120,000',
        ratings: '7.14'
    },
    {
        id: "3",
        images: ['/bg3.jpg'],
        title: 'The Thomas Property',
        location: 'Lekki Phase 1, Lagos, Nigeria.',
        price: '₦110,000',
        ratings: '5.06'
    },
    {
        id: "4",
        images:['/bg4.jpg', '/bg2.jpg', '/bg4.jpg'],
        title: 'CBC Building, Pennisulla',
        location: 'Lekki Phase 1, Lagos, Nigeria.',
        price: '₦250,000',
        ratings: '6.09'
    },

]


  return (
    <section>
      <div className="lg:px-10 px-5 py-4 flex not-lg:flex-wrap gap-4 items-center justify-between border-b border-solid">
        <Tabs defaultValue="top_rates" className="overflow-x-scroll no-scrollbar">
          <TabsList className="font-lato bg-transparent w-fit no-scrollbar gap-2">
            {["top_rates", "best_offers", "popular", "nearby"].map((value) => (
              <TabsTrigger
                key={value}
                value={value}
                className="data-[state=active]:bg-aparte-yellow data-[state=active]:text-black text-gray-400 !shadow-none hover:font-semibold transition-all cursor-pointer duration-300 border-black data-[state=active]:border-solid rounded-full bg-gray-200 border-none p-4"
              >
                {value.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value="top_rates" className="flex flex-col"></TabsContent>
          <TabsContent value="best_offers"></TabsContent>
        </Tabs>
        <FilterForm />
        <FilterButton />
      </div>

      <div className="lg:px-10 px-5 my-4 flex gap-x-2 gap-y-4 not-lg:flex-wrap">
        <div className="h-screen w-full items-stretch lg:w-1/4 rounded-2xl relative">
          <iframe
            src={`https://www.google.com/maps?q=${encodeURIComponent(where)}&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0, borderRadius: "1rem" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>

          <Link
            href={`https://www.google.com/maps/place/${encodeURIComponent(where)}`}
            target="_blank"
            className="shadow-none cursor-pointer bg-aparte-yellow absolute bottom-5 left-5 hover:bg-aparte-yellow/80 px-6 py-4 max-h-14 rounded-full"
          >
            Show on map
          </Link>
        </div>

        <PropertyCarousel propertyWithImages={data} />
      </div>
    </section>
  );
};

export default FilterPage;
