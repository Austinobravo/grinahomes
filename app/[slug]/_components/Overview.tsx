import Image from "next/image";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";


const favorite = [
   {
      title: "Cleanliness",
      rating: "8.2",
      image: "/fav_1.png",
   },
   {
      title: "Accuracy",
      rating: "7.3",
      image: "/fav_2.png",
   },
   {
      title: "Check-in",
      rating: "9.2",
      image: "/fav_3.png",
   },
   {
      title: "Communication",
      rating: "9.0",
      image: "/fav_4.png",
   },
   {
      title: "Location",
      rating: "8.4",
      image: "/fav_5.png",
   },
   {
      title: "Value",
      rating: "8.2",
      image: "/fav_6.png",
   },
];
const OverviewAndGuest = async ({ property }: { property: any }) => {
   const profile = property?.host?.profile;
   const hostImage = profile.photoFileURL ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/${profile.photoFileURL}` : "/aparte_avatar_black.png"
   return (
      <section className="divide-y-2 divide-solid border-t-2 border-solid pt-4 mt-20">
         <div className="flex justify-between lg:flex-nowrap flex-wrap gap-10 py-10">
            <div className="space-y-4 lg:w-3/5">
               <h3 className="font-medium lg:text-3xl text-xl">Overview</h3>
               <div className="space-y-1">
                  <h4 className="font-lato font-bold lg:text-xl text-sm text-[#484848]">
                     {property.availableSpace} {property.availableSpace && ","} {property.address}
                  </h4>
                  {/* <p className='line-clamp-3'>{property.overview}<Link href={``} className='text-aparte-yellow'>See more</Link></p> */}
                  <p className="">{property.overview}</p>
               </div>
            </div>
            <div className="font-lato lg:text-xl text-sm space-y-5 lg:w-2/5 w-full">
               <div className="space-y-4 w-full">
                  <h3 className="font-medium lg:text-3xl text-xl">Meet your host</h3>
                  <div className="divide-y-2 divide-solid">
                     <figure className="flex gap-2 font-lato py-4">
                        <Avatar className="size-20">
                           <AvatarImage src={hostImage} className="object-cover"/>
                           <AvatarFallback>{profile.firstName?.slice(0,2)}</AvatarFallback>
                        </Avatar>
                        <figcaption>
                           <h3 className="font-bold">
                              {profile.firstName} {profile.lastName}
                           </h3>
                           <span className="text-sm text-[#484848]">Host</span>
                        </figcaption>
                     </figure>
                     <div className="font-lato py-4 space-y-2">
                        <h3 className="font-bold lg:text-xl text-lg">Host details</h3>
                        <div className="text-sm space-y-1">
                           <h3>Response rate: 100%</h3>
                           <h4>Responds within the hour</h4>
                        </div>
                        {/*  <Sheet>
                          <SheetTrigger asChild>
                        <Button className='shadow-none cursor-pointer bg-aparte-yellow  hover:bg-aparte-yellow/80 px-6 py-4 size-full max-h-14 rounded-3xl w-full  text-black font-lato'>Message host</Button>
                          </SheetTrigger>
                          <SheetContent className='overflow-y-auto'>
                            <SheetHeader>
                              <SheetTitle></SheetTitle>
                              <SheetDescription>
                               
                              </SheetDescription>
                            </SheetHeader>
                            <ContactHostForm property={property} profile={profile} />
                            {/* <FilterComponent /> 
                          </SheetContent>
                        </Sheet>
 */}
                     </div>
                     <div className="flex gap-2 justify-between py-4">
                        <h3>
                           <span className="font-bold lg:text-xl text-lg">6</span> Reviews
                        </h3>
                        <h3>
                           <span className="font-bold lg:text-xl text-lg">8.56</span> Rating
                        </h3>
                        <h3>
                           <span className="font-bold lg:text-xl text-lg">1</span> Month hosting
                        </h3>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <div className="space-y-10 mt-10 ">
            <div className="space-y-1">
               <h2 className="lg:text-2xl text-lg font-bold">Guest favorite</h2>
               <h4 className="text-[#7C7C7C]">One of the most loved homes on Aparte based on ratings, reviews, and reliability</h4>
            </div>
            <div className="flex items-center gap-3">
               <span className="bg-black text-white rounded-full py-2 px-4 text-xl font-medium font-lato">4.3/5</span>
               <div className="font-lato">
                  <h4 className="lg:text-xl text-base font-bold">Very Good</h4>
                  <h5 className="text-sm">225 reviews</h5>
               </div>
            </div>
            <div className="flex gap-10 lg:flex-nowrap flex-wrap">
               <ul className="space-y-2 font-lato text-xs lg:w-4/12">
                  <li className="bg-[#EBECF2] px-4 py-2 w-fit rounded-sm">All Reviews(122)</li>
                  <li className="bg-[#EBECF2] px-4 py-2 w-fit rounded-sm">Positive Reviews(122)</li>
                  <li className="bg-[#EBECF2] px-4 py-2 w-fit rounded-sm">Reviews with photo/videos(4)</li>
                  <li className="bg-[#EBECF2] px-4 py-2 w-fit rounded-sm">Negative Reviews(8)</li>
               </ul>
               <div className="grid lg:grid-cols-6 sm:grid-cols-3 grid-cols-2 gap-5 lg:w-8/6">
                  {favorite.map((fav, index) => (
                     <div key={index} className="border-l-2 border-solid lg:px-2 px-4 font-lato ">
                        <h3 className="text-xl">{fav.title}</h3>
                        <h4 className="text-2xl font-black mb-10">{fav.rating}</h4>
                        <Image src={fav.image} width={500} height={200} alt={fav.title} className="size-12 object-contain" />
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>
   );
};

export default OverviewAndGuest;
