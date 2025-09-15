'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
// import HomeHeroForm from '@/app/(pageswithnav)/(home)/_components/HomeHeroForm';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const FilterForm = () => {
  const [open, setOpen] = React.useState(false);
  const [searchValues, setSearchValues] = React.useState({
    where: "Lagos Address",
    guests: { adults: 2, children: 0, infants: 0, pets: 0 },
    duration: {
      from: new Date(),
      to: new Date(),
    },
  });

  const formatDateRange = (from: Date, to: Date) => {
    return `${from.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} - ${to.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`;
  };

  const totalGuests = Object.values(searchValues.guests).reduce((sum, val) => sum + Number(val), 0);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <div className='border border-solid flex items-center lg:text-sm text-xs p-2 rounded-full gap-4 font-lato cursor-pointer'>
          <h3>{searchValues.where || "Where?"}</h3>
          <time>{formatDateRange(searchValues.duration.from, searchValues.duration.to)}</time>
          <p>{totalGuests} guest{totalGuests > 1 ? 's' : ''}</p>
          <Button variant={"secondary"} className='shadow-none bg-aparte-yellow hover:bg-aparte-yellow/80 px-6 py-4 max-h-14 rounded-full'>Search</Button>
        </div>
      </SheetTrigger>
      <SheetContent side='top'>
        <SheetHeader>
          <SheetTitle>Filter your stay</SheetTitle>
          <SheetDescription>Select your preferences below</SheetDescription>
        </SheetHeader>
        {/* <HomeHeroForm
          initialValues={searchValues}
          onSheetSubmit={(values) => {
            setSearchValues(values); 
            setOpen(false); 
          }}
        /> */}
      </SheetContent>
    </Sheet>
  );
};

export default FilterForm;
