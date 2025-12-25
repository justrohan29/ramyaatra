"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const photos = [
  {
    id: 1,
    src: "https://i.postimg.cc/rmvVKcM4/a.jpg",
    caption: "Maha Aarti",
  },
  {
    id: 2,
    src: "https://i.postimg.cc/Y9JrhkMG/b.jpg",
    caption: "Cultural Dance",
  },
  {
    id: 3,
    src: "https://i.postimg.cc/9MvmrVCf/c.jpg",
    caption: "Yatra Procession",
  },
  {
    id: 4,
    src: "https://i.postimg.cc/027QK66k/d.jpg",
    caption: "Bhajan Sandhya",
  },
  {
    id: 5,
    src: "https://i.postimg.cc/d1zsLvwV/e.jpg",
    caption: "Prasad Distribution",
  },
]

export function PhotoCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length)
  }

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-orange-50">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 sm:mb-12 text-gray-900">
          Glimpses of <span className="text-orange-600">Devotion</span>
        </h2>

        <div className="relative max-w-6xl mx-auto">
          {/* Carousel Container */}
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {photos.map((photo) => (
                <div key={photo.id} className="min-w-full px-1 sm:px-2">
                  <div className="relative group overflow-hidden rounded-xl shadow-2xl">
                    <img
                      src={photo.src || "/placeholder.svg"}
                      alt={photo.caption}
                      className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <Button
            onClick={prevSlide}
            variant="outline"
            size="icon"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white border-2 border-orange-500 text-orange-600 rounded-full w-10 h-10 sm:w-12 sm:h-12 shadow-xl hover:-translate-y-1/2 hover:-translate-x-1 transition-all"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>
          <Button
            onClick={nextSlide}
            variant="outline"
            size="icon"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white border-2 border-orange-500 text-orange-600 rounded-full w-10 h-10 sm:w-12 sm:h-12 shadow-xl hover:-translate-y-1/2 hover:translate-x-1 transition-all"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6 sm:mt-8">
            {photos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 sm:h-3 rounded-full transition-all ${
                  index === currentIndex ? "bg-orange-600 w-6 sm:w-8" : "w-2 sm:w-3 bg-orange-200 hover:bg-orange-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
