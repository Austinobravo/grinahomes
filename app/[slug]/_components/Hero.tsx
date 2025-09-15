import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const Hero = async ({property}:{property:any}) => {

   const propertyImages = await Promise.all(
     property.images.map(async (image:any) => {
     const imageID = image.imageFileURL;
     const fetchedImage = imageID ?  imageID : '/bg1.jpg'
     return {image : fetchedImage}
    })
   )

  return (
    <section className='flex lg:max-h-[470px] lg:flex-nowrap flex-wrap gap-2'>
        <Image src={propertyImages[0]?.image} width={500} height={200} alt='Hero 1' className='object-cover items-stretch lg:w-1/2 w-full lg:rounded-tl-2xl lg:rounded-bl-2xl rounded-2xl lg:rounded-tr-none lg:rounded-br-none'/>
        <div className='lg:w-1/2 w-full flex lg:flex-nowrap flex-wrap gap-2'>
        {propertyImages[2]?.image && propertyImages[3]?.image &&
            <div className='flex flex-col gap-y-2 w-full'>
                <Image src={propertyImages[2]?.image} width={500} height={200} alt='Hero 2' className='object-cover h-1/2 '/>
                <Image src={propertyImages[3]?.image} width={500} height={200} alt='Hero 3' className='object-cover h-1/2'/>
            </div>
        }
            <div className="relative bg-cover grid place-content-end w-full lg:rounded-tr-2xl lg:rounded-br-2xl rounded-2xl lg:rounded-tl-none lg:rounded-bl-none p-4 h-[470px]" style={{"backgroundImage": `url(${propertyImages[1]?.image || "/bg1.jpg"}`}}>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className='shadow-none cursor-pointer bg-aparte-yellow  hover:bg-aparte-yellow/80 px-6 py-4 size-full max-h-14 rounded-3xl w-full max-w-40 text-black font-lato'>Show All Photos <span className="font-bold">{propertyImages.length}</span> </Button>
                  
                </DialogTrigger>
                <DialogContent className='overflow-auto sm:max-w-3xl max-h-full no-scrollbar'>
                  <DialogHeader>
                    <DialogTitle></DialogTitle>
                    <DialogDescription>
                     
                    </DialogDescription>
                  </DialogHeader>
                  <div className='grid sm:grid-cols-3 gap-2 w-full overflow-auto no-scrollbar'>
                    {propertyImages.length >=1 ?
                    propertyImages.map((images, index) => (
                      <Image key={index} src={images?.image} width={500} height={200} alt='Hero 1' className='object-cover size-40 rounded-2xl w-full'/>
                    ))
                    :
                    <p>No images to display</p>
                    }
                   
                  </div>
                </DialogContent>
              </Dialog>

            </div>
        </div>

    </section>
  )
}

export default Hero