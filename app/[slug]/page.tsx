import { Heart, Share2 } from 'lucide-react'
import React, { cache } from 'react'
import Hero from './_components/Hero'

import { notFound } from 'next/navigation'
import DetailsAndAmenities from './_components/Details';
import OverviewAndGuest from './_components/Overview';
import ReviewsAndLinks from './_components/Reviews';

 export const fetchPropertyData = cache(async (id:string) => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/properties/${id}`, {
    //   headers: headers(),
      next: { revalidate: 60 },
    });
    const result = await response.json();
    return result.data.property;
  } catch (error) {
    console.error("Error fetching properties:", error);
    return null;
  }
});
const page = async ({params}: {params: Promise<{slug:string}>}) => {
    const id = (await params).slug
    const property = await fetchPropertyData(id)
    if(!property) return notFound()
  return (
    <section>
        <div className='border-b border-solid p-3'>
            <div className='w-fit ml-auto flex gap-2'>
                <div className='bg-gray-200 cursor-pointer rounded-full flex justify-center items-center size-10'>
                    <Heart />
                </div>
                <div className='bg-gray-200 cursor-pointer rounded-full flex justify-center items-center size-10'>
                    <Share2 />
                </div>
            </div>

        </div>
        <div className='lg:px-20 sm:px-10 px-5 py-10 space-y-5'>
            <Hero property={property}/>
            <DetailsAndAmenities property={property}/>
            <OverviewAndGuest property={property}/>
            <ReviewsAndLinks property={property}/>

        </div>
      
    </section>
  )
}

export default page
