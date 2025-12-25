import { Calendar, MapPin, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function GalleryHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hindu-temple-festival-celebration-with-devotees.jpg"
          alt="Ramayan Shobha Yatra Gallery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <Link href="/">
          <Button
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold px-6 mb-8 bg-transparent"
          >
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight text-white mb-6">
          Event <span className="text-orange-500">Gallery</span>
        </h1>

        <p className="text-white/90 text-xl max-w-3xl mx-auto mb-8">
          Relive the divine moments from our previous Shri Ramayan Shobha Yatra celebrations
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <div className="flex items-center gap-3 text-white">
            <Calendar className="w-6 h-6 text-yellow-400" />
            <span className="text-lg">25th January 2026</span>
          </div>
          <div className="flex items-center gap-3 text-white">
            <MapPin className="w-6 h-6 text-yellow-400" />
            <span className="text-lg">Rajasthan Apartment, Dwarka Sec 4</span>
          </div>
        </div>
      </div>
    </section>
  )
}
