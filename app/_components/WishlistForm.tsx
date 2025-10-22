"use client"

import React, { useEffect, useState } from "react"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { Heart } from "lucide-react"

import { useRouter } from "next/navigation"
import axios from "axios"


const WishlistForm = ({ property }: {property: any}) => {
  const [isInWishlist, setIsInWishlist] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  // Fetch wishlist data when mounted
  // useEffect(() => {
  //   const fetchWishlist = async () => {
  //     try {
  //       const res = await fetch(`/api/wishlists`, {
  //         credentials: "include",
  //         next: { revalidate: 0 },
  //       })
  //       const data = await res.json()
  //       const wishlistArray = data ?? []
  //       const found = wishlistArray?.find(
  //         (item: any) => item.propertyID === property.uuid
  //       )
  //       setIsInWishlist(Boolean(found))
  //     } catch (err) {
  //       console.error("Error fetching wishlist", err)
  //     }
  //   }
  //   fetchWishlist()
  // }, [property.uuid])

  // Toggle wishlist
const handleToggleWishlist = async () => {
  setLoading(true)
  try {
    // await axios.post(
    //   `/api/wishlists`,
    //   { propertyID: property.uuid },
    // )
    setIsInWishlist((prev) => !prev)
    router.refresh()
  } catch (err) {
    console.error("Error toggling wishlist", err)
  } finally {
    setLoading(false)
  }
}


  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className="size-9 rounded-full cursor-pointer ml-auto bg-white/40 flex justify-center items-center"
          onClick={()=>handleToggleWishlist()}
        >
          <Heart
            size={18}
            className={isInWishlist ? "!text-red-500" : "transparent"}
            fill={isInWishlist ? "#fb2c36" : "none"}
          />
        </div>
      </TooltipTrigger>
      <TooltipContent side="top">
        <p>{isInWishlist ? "Remove from wishlist" : "Add to wishlist"}</p>
      </TooltipContent>
    </Tooltip>
  )
}

export default WishlistForm
