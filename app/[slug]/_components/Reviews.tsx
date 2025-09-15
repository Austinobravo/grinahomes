import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from 'next/link'
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image';

const data = [
    {
        ratings: 3,
        testimonial: "“Ut ullamcorper hendrerit tempor. Aliquam in rutrum dui. Maecenas ac placerat metus, in faucibus est.”",
        image: "/testimonial_avatar.png",
        name: "Robert Fox",
        duration: "2 years"
    },
    {
        ratings: 5,
        testimonial: "“Ut ullamcorper hendrerit tempor. Aliquam in rutrum dui. Maecenas ac placerat metus, in faucibus est.”",
        image: "/testimonial_avatar.png",
        name: "Robert Fox",
        duration: "2 years"
    },
    {
        ratings: 3,
        testimonial: "“Ut ullamcorper hendrerit tempor. Aliquam in rutrum dui. Maecenas ac placerat metus, in faucibus est.”",
        image: "/testimonial_avatar.png",
        name: "Robert Fox",
        duration: "2 years"
    },
]

const links = [
    {
        title: "House rules",
        children: [
          "Check-in after 15:00",
          "Checkout before 10:00",
          "4 guest maximum"
        ]
    },
    {
        title: "Cancellation policy",
        children: [
          "Free cancellation before 31 Mar. Cancel before check-in on 1 Apr for partial refund. Review this host’s full policy for details"
        ]
    },
    {
        title: "Safety & Property",
        children: [
          "Carbon monoxide alarm", "Smoke alarm", "Some space are shared"
        ]
    },
]
const ReviewsAndLinks = async ({property}:{property: any}) => {
    const StarRatings = ({rating}:{rating: number}) => {
        const maxStars = 5
        // const filledStars = Array(rating).fill(<AiFillStar size={20} color="#FFAA00" />)
        // const emptyStars = Array(maxStars - rating).fill(<AiOutlineStar size={20} color="#FFAA00" />)

        return (
            <>
            {[...Array(rating)].map((_, index) => (
                <AiFillStar key={`filled-${index}`} size={20} color="#000000" />
            ))}
             {[...Array(maxStars - rating)].map((_, index) => (
                <AiOutlineStar key={`empty-${index}`} size={20} color="#000000" />
            ))}
            </>
        )
    }
  return (
    <section className='divide-y-2 divide-solid border-t-2 border-solid pt-4 mt-20'>
    <div className='space-y-10 py-10'>
        <div className='space-y-1'>
            <h2 className='text-xl lg:text-3xl font-bold'>Guest Reviews</h2>
            <h4 className='text-[#7C7C7C]'>This home is a guest favorite based on ratings, reviews and reliability</h4>
        </div>
        <div className='overflow-x-scroll  no-scrollbar'>
        <div className='flex gap-5'>
            {data.map((item, index) => (
                <Card key={`${item.name}-${index}`} className={`group font-lato !shrink-0 shadow-none border-solid hover:bg-aparte-green transition-all duration-700  border lg:w-[424px] w-72`}>
                <CardHeader className=''>
                    <CardTitle className=' pt-2 flex gap-2'>
                        <StarRatings rating={item.ratings} />
                        <span className='text-sm'>2 days ago</span>
                    </CardTitle>
                
                </CardHeader>
                <CardContent className='font-semibold group-hover:text-white'>
                    {item.testimonial}
                    <Link href="" className='text-aparte-yellow underline'>See More</Link>
                
                </CardContent>
                <CardFooter className={`group-hover:text-white  text-sm  flex justify-between pt-4`}>
                <div className='flex gap-2 items-center'>
                    {/* <Image src={item.image} width={500} height={200} alt={item.name} className='size-12' /> */}
                    <Avatar className='size-12'>
                            <AvatarImage  src={item.image} className='object-contain' />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                    <div>
                        <h2 className='text-base font-bold'>{item.name}</h2>
                        <h3 className='text-sm '>{item.duration} on Aparté</h3>

                    </div>
                            
                                
    
                        </div>
                        <div>
                            {/* <VscQuote size={36} color='#DADDE5'/> */}
                        </div>

                </CardFooter>
            </Card>
            ))}
        </div>
        </div>
 

    </div>
    <div className='space-y-10 mt-10 '>
       <div className={`font-lato grid lg:divide-y-0 divide-y-2 divide-solid lg:grid-cols-3 gap-7 `}>
                 {links.map((footerLink, index) =>(
                   <ul key={index} className='space-y-3 py-3'>
                     <span className='font-bold'>{footerLink.title}</span>
                     {footerLink.children.map((link, linkIndex) => (
                       <li key={linkIndex} className='text-sm pt-5 hover:translate-x-1 transition-all duration-500 hover:font-semibold'>
                         <span >{link}</span>
                       </li>
       
                    ))}
                    <Link href="" className='underline font-bold'>Show more</Link>
                   </ul>
                 ))}
               </div>
    </div>
    
</section>
  )
}

export default ReviewsAndLinks