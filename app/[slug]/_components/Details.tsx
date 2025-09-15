import { Button } from '@/components/ui/button'
import { MapPin } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

// const data = [
//     {
//         name: "Wifi",
//         image: "/wifi.png",
//     },
//     {
//         name: "Kitchen",
//         image: "/kitchen.png",
//     },
//     {
//         name: "Washer",
//         image: "/washer.png",
//     },
//     {
//         name: "BBQ Grill",
//         image: "/bbq.png",
//     },
//     {
//         name: "Pool",
//         image: "/pool.png",
//     },
//     {
//         name: "Hot tub",
//         image: "/hottub.png",
//     },
//     {
//         name: "TV",
//         image: "/tv.png",
//     },
//     {
//         name: "First aid kit",
//         image: "/firstaid.png",
//     },
//     {
//         name: "Outdoor dining",
//         image: "/outdoordining.png",
//     },
//     {
//         name: "Fire pit",
//         image: "/firepit.png",
//     },
//     {
//         name: "Pool table",
//         image: "/pooltable.png",
//     },
//     {
//         name: "Smoke alarm",
//         image: "/smokealarm.png",
//     },
//     {
//         name: "Outdoor shower",
//         image: "/outdoorshower.png",
//     },
//     {
//         name: "Piano",
//         image: "/piano.png",
//     },
//     {
//         name: "Lake access",
//         image: "/lakeaccess.png",
//     },
//     {
//         name: "Beach access",
//         image: "/beachhouse.png",
//     },
// ]
const data = [
    {
          image: "/wifi.png",
          title: "Wifi"
        },
        {
          image: "/tv.png",
          title: "TV"
        },
        {
          image: "/kitchen.png",
          title: "Kitchen"
        },
        {
          image: "/parking.png",
          title: "Free parking on premises"
        },
        {
          image: "/paid_parking.png",
          title: "Paid parking on premises"
        },
        {
          image: "/ac.png",
          title: "Air conditioning"
        },
        {
          image: "/pool.png",
          title: "Pool"
        },
        {
          image: "/hottub.png",
          title: "Hot tub"
        },
        {
          image: "/patio.png",
          title: "Patio"
        },
]

const DetailsAndAmenities = async ({property}:{property:any}) => {
  return (
    <section className='divide-y-2 divide-solid'>
        <div className='flex items-center justify-between lg:flex-nowrap flex-wrap gap-10 py-10'>
            <div className='space-y-4 lg:w-3/5'>
                <h3 className='font-medium lg:text-4xl text-xl'>{property.title}</h3>
                <div className='space-y-1'>
                    <h4 className='font-lato font-bold lg:text-xl text-sm text-[#484848]'>{property.availableSpace} {property.availableSpace && ","} {property.address}.</h4>
                    <ul className='list-disc list-inside flex gap-1 font-lato lg:text-base text-sm text-[#484848]'>
                        <li>{property.guests} {property.guests <= 1 ? "guest" : "guests"}</li>
                        <li>{property.bedrooms} {property.bedrooms <= 1 ? "bedroom" : "bedrooms"} </li>
                        <li>{property.beds} {property.beds <= 1 ? "bed" : "beds"}</li>
                        <li>{property.bathrooms} {property.bathrooms <= 1 ? "bathroom" : "bathrooms"}</li>
                    </ul>
                </div>
                <h5 className='flex gap-1 font-lato lg:text-xl text-sm'><MapPin /> {property.address}</h5>
            </div>
            <div className='font-lato lg:text-xl text-sm space-y-5 lg:w-2/5 w-full'>
                <div className='space-y-1 w-full'>
                    <div className='flex items-center justify-between'>
                        <h3 className=''><span className='font-bold'>₦{property.cost}</span> x 1 night</h3>
                        <h4 className='font-bold lg:text-2xl text-sm'>₦{property.cost}</h4>
                    </div>
                    <div className='flex items-center justify-between'>
                        <h3>Stayfindar service fee</h3>
                        <h4 className='font-bold'>₦15,000</h4>
                    </div>
                </div>
                <Link href={`/property/${property.uuid}/payment`}>
                    <Button className='shadow-none cursor-pointer bg-aparte-yellow  hover:bg-aparte-yellow/80 px-6 py-4 size-full max-h-14 rounded-3xl w-full  text-black font-lato'>Reserve</Button>
                </Link>
            </div>

        </div>
        <div className='py-10 flex sm:flex-nowrap flex-wrap gap-10'>
            <div className='lg:w-3/5 space-y-4'>
                <h2 className='lg:text-3xl text-xl font-medium'>Amenities</h2>
                <div className='grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-3 gap-10'>
                    {property.amenities.map((item:any) => (
                        <figure key={item?.amenity.name} className='flex gap-2'>
                            <Image src={data.find((value) => value.title?.toLocaleLowerCase().includes(item?.amenity.name?.toLocaleLowerCase()))?.image as string || "/ac.png"} width={500} height={200} alt={item.amenity.name} priority className='object-contain size-5'/>
                            <figcaption className='font-lato text-sm'>{item.amenity.name}</figcaption>
                        </figure>
                    ))}
                    
                </div>
            </div>
            <div className='lg:w-2/5 space-y-4'>
                <h2 className='lg:text-3xl text-xl font-medium'>Explore the area</h2>
                <div className='h-full'>
                <iframe
                src={`https://www.google.com/maps?q=${property.address}&output=embed`}
                width="100%"
                height="100%"
                style={{"border":0, "borderRadius": "1rem"}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade">

                </iframe>

                </div>
                

            </div>

        </div>
        
    </section>
  )
}

export default DetailsAndAmenities