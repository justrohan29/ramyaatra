"use client"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { X, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

const galleryImagesByYear = {
  2024: [
    {
      id: 1,
      src: "/hindu-temple-festival-celebration-with-devotees.jpg",
      alt: "Devotees celebrating at the Ramayan Shobha Yatra 2024",
      category: "Main Event",
    },
    {
      id: 2,
      src: "/traditional-indian-festival-procession-with-decora.jpg",
      alt: "Decorated chariot in the yatra procession 2024",
      category: "Procession",
    },
    {
      id: 3,
      src: "/hindu-devotees-performing-aarti-with-diyas.jpg",
      alt: "Devotees performing aarti with diyas 2024",
      category: "Rituals",
    },
    {
      id: 4,
      src: "/colorful-rangoli-with-flowers-diwali-festival.jpg",
      alt: "Beautiful rangoli decorations 2024",
      category: "Decorations",
    },
  ],
  2023: [
    {
      id: 5,
      src: "/group-of-people-in-traditional-indian-attire-danci.jpg",
      alt: "Cultural dance performance 2023",
      category: "Performance",
    },
    {
      id: 6,
      src: "/hindu-temple-ceremony-with-priests-and-devotees.jpg",
      alt: "Temple ceremony with priests 2023",
      category: "Rituals",
    },
    {
      id: 7,
      src: "/crowd-of-devotees-with-saffron-flags-religious-pro.jpg",
      alt: "Devotees with saffron flags 2023",
      category: "Procession",
    },
  ],
  2022: [
    {
      id: 8,
      src: "/indian-street-festival-food-stalls-and-decorations.jpg",
      alt: "Festival food stalls and decorations 2022",
      category: "Community",
    },
    {
      id: 9,
      src: "/children-dressed-as-rama-and-sita-ramayan-characte.jpg",
      alt: "Children dressed as Ramayan characters 2022",
      category: "Performance",
    },
    {
      id: 10,
      src: "/indian-musicians-playing-traditional-instruments-d.jpg",
      alt: "Traditional musicians performing 2022",
      category: "Performance",
    },
  ],
  2021: [
    {
      id: 11,
      src: "/hindu-devotional-gathering-evening-prayers-temple.jpg",
      alt: "Evening prayers and devotional gathering 2021",
      category: "Rituals",
    },
    {
      id: 12,
      src: "/decorated-indian-elephant-in-religious-procession.jpg",
      alt: "Decorated elephant in the procession 2021",
      category: "Main Event",
    },
  ],
}

const years = Object.keys(galleryImagesByYear).sort((a, b) => Number(b) - Number(a))

export function GalleryGrid() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string; category: string } | null>(null)

  return (
    <section className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4">
        {years.map((year) => (
          <div key={year} className="mb-16">
            {/* Year Header */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-4xl font-serif font-bold text-orange-800">{year}</h2>
              <Button
                variant="outline"
                className="border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white transition-all bg-transparent"
              >
                See Full Album
                <ExternalLink className="ml-2 w-4 h-4" />
              </Button>
            </div>

            {/* Gallery Grid for the Year */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {galleryImagesByYear[year as keyof typeof galleryImagesByYear].map((image) => (
                <div
                  key={image.id}
                  onClick={() => setSelectedImage(image)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300"
                >
                  <img
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <span className="inline-block px-3 py-1 bg-orange-600 text-white text-xs rounded-full mb-2">
                        {image.category}
                      </span>
                      <p className="text-white text-sm">{image.alt}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Image Modal */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-5xl p-0 bg-black border-none">
            {selectedImage && (
              <div className="relative">
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 z-50 p-2 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
                <img
                  src={selectedImage.src || "/placeholder.svg"}
                  alt={selectedImage.alt}
                  className="w-full h-auto max-h-[85vh] object-contain"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <span className="inline-block px-4 py-2 bg-orange-600 text-white rounded-full mb-3">
                    {selectedImage.category}
                  </span>
                  <p className="text-white text-lg">{selectedImage.alt}</p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
