import React from 'react'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from '@/components/ui/button'
import { ListFilter } from 'lucide-react'
import FilterComponent from './FilterComponent'

const FilterButton = () => {
  return (
    <Sheet>
  <SheetTrigger asChild>
        <Button variant={"secondary"} className='font-lato border rounded-full border-solid cursor-pointer '><ListFilter /> Filters</Button>
  </SheetTrigger>
  <SheetContent className='overflow-y-auto'>
    <SheetHeader>
      <SheetTitle></SheetTitle>
      <SheetDescription>
       
      </SheetDescription>
    </SheetHeader>
    <FilterComponent />
  </SheetContent>
</Sheet>
  )
}

export default FilterButton
