
import Link from "next/link";
import PropertyCard from "./_components/PropertyCard"
import { ArrowLeft } from "lucide-react";

export default async function PropertyDetail( {params} : { params: Promise<{ id: string }> }) {
  const id = (await params).id;



  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80">
            <ArrowLeft size={20} />
            <span className="font-semibold">Back to Properties</span>
          </Link>
        </div>
      </header>



      <PropertyCard id={id} />
    </main>
  )
}
