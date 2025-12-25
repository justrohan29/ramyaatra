import { Hero } from "@/components/hero"
import { PhotoCarousel } from "@/components/photo-carousel"
import { ChiefGuests } from "@/components/chief-guests"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <PhotoCarousel />
      <ChiefGuests />
      <ContactSection />
      <Footer />
    </main>
  )
}
