"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import qs from "query-string";
import { Slider } from "@/components/ui/slider";

const FilterComponent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [amenities, setAmenities] = useState<any[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedRatings, setSelectedRatings] = useState<number[]>([]);
  const [searchTitle, setSearchTitle] = useState("");

  // ---- price state ----
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(2000000);

  // Parse query params into state
  // useEffect(() => {
  //   const current = qs.parse(searchParams.toString(), { arrayFormat: "comma" });

  //   const amenitiesFromQuery = Array.isArray(current.amenities)
  //     ? current.amenities
  //     : current.amenities
  //     ? [current.amenities]
  //     : [];

  //   setSelectedAmenities(
  //     amenitiesFromQuery.filter((a): a is string => typeof a === "string")
  //   );

  //   setSelectedRatings(
  //     Array.isArray(current.ratings)
  //       ? current.ratings.map((r) => parseInt(r as string, 10))
  //       : current.ratings
  //       ? [parseInt(current.ratings as string, 10)]
  //       : []
  //   );

  //   setSearchTitle((current.title as string) || "");

  //   // Initialize prices from query if present
  //   if (current.minPrice) setMinPrice(Number(current.minPrice));
  //   if (current.maxPrice) setMaxPrice(Number(current.maxPrice));
  // }, [searchParams]);

  // Fetch amenities
  useEffect(() => {
    const fetchAmenities = async () => {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_BASE_URL}/amenities`
      );
      setAmenities(res.data.data.amenities);
    };
    fetchAmenities();
  }, []);

  // ---- update query string ----
  const updateFilters = (newFilters: any) => {
    const current = qs.parse(searchParams.toString());
    const updated = { ...current, ...newFilters };

    Object.keys(updated).forEach((key) => {
      if (
        !updated[key] ||
        (Array.isArray(updated[key]) && updated[key].length === 0)
      ) {
        delete updated[key];
      }
    });

    const query = qs.stringify(updated, { arrayFormat: "comma" });
    router.replace(`/filter?${query}`);
  };

  // Watch filters
  // useEffect(() => {
  //   updateFilters({
  //     amenities: selectedAmenities,
  //     ratings: selectedRatings,
  //     title: searchTitle,
  //     minPrice,
  //     maxPrice,
  //   });
  // }, [selectedAmenities, selectedRatings, searchTitle, minPrice, maxPrice]);

  // ---- handlers ----
  const toggleAmenity = (id: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(id) ? prev.filter((aid) => aid !== id) : [...prev, id]
    );
  };

  const toggleRating = (rating: number) => {
    setSelectedRatings((prev) =>
      prev.includes(rating) ? prev.filter((r) => r !== rating) : [...prev, rating]
    );
  };

  return (
    <div className="font-lato">
      <div className="flex items-center justify-between border-b border-solid p-4">
        <h3 className="font-bold lg:text-xl text-base">Popular Filter</h3>
        <Button
          variant="secondary"
          onClick={() => {
            setSelectedAmenities([]);
            setSelectedRatings([]);
            setSearchTitle("");
            setMinPrice(0);
            setMaxPrice(2000000);
            router.replace("/filter");
          }}
          className="border border-solid rounded-full cursor-pointer"
        >
          Reset Filter
        </Button>
      </div>

      <div className="p-4 space-y-7">
        {/* ---- Search ---- */}
        <div className="space-y-2">
          <Label htmlFor="search">Search by property name</Label>
          <div className="border flex items-center rounded-full">
            <Input
              id="search"
              placeholder="eg: Marriot"
              value={searchTitle}
              onChange={(e) => setSearchTitle(e.target.value)}
              className="!bg-transparent border-none h-14 focus-visible:!ring-0 shadow-none"
            />
          </div>
        </div>

        {/* ---- Ratings ---- */}
        <div>
          <h3 className="lg:text-lg text-base font-bold">Property Rating</h3>
          <h4 className="lg:text-sm text-xs">Includes stars and other ratings.</h4>
          <div className="mt-5 space-y-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <div key={star} className="flex justify-between items-center">
                <div className="flex gap-2 items-center">
                  <Checkbox
                    checked={selectedRatings.includes(star)}
                    onCheckedChange={() => toggleRating(star)}
                    className="size-6 cursor-pointer"
                  />
                  <span>
                    {star} Star{star > 1 && "s"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---- Price Range ---- */}
        <div className="space-y-4">
          <h3 className="lg:text-lg text-base font-bold">Price Range</h3>
          <Slider
            value={[minPrice, maxPrice]}
            min={0}
            max={2000000}
            step={1000}
            onValueChange={(values) => {
              setMinPrice(values[0]);
              setMaxPrice(values[1]);
            }}
          />
          <div className="flex gap-2 items-center">
            <div>
              <h4 className="text-sm font-lato">Minimum</h4>
              <Input
                id="min"
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value))}
                className="!bg-transparent border border-solid h-14 focus-visible:!ring-0 shadow-none rounded-full"
              />
            </div>
            <div>
              <h4 className="text-sm font-lato">Maximum</h4>
              <Input
                id="max"
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="!bg-transparent border border-solid h-14 focus-visible:!ring-0 shadow-none rounded-full"
              />
            </div>
          </div>
        </div>

        {/* ---- Amenities ---- */}
        <div>
          <div className="mt-5 space-y-3">
            {amenities.map((amenity) => (
              <div
                key={amenity.uuid}
                className="flex justify-between items-center"
              >
                <div className="flex gap-2 items-center">
                  <Checkbox
                    checked={selectedAmenities.includes(amenity.uuid)}
                    onCheckedChange={() => toggleAmenity(amenity.uuid)}
                    className="size-6 cursor-pointer"
                  />
                  <span>{amenity.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterComponent;
