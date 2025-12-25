"use client"

import type React from "react"

import { Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { submitJoinForm } from "@/app/actions/submit-form"
import { useToast } from "@/hooks/use-toast"

export function Hero() {
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    age: "",
    gender: "",
    society: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const result = await submitJoinForm(formData)

      if (result.success) {
        toast({
          title: "Success!",
          description: result.message,
        })
        // Reset form
        setFormData({
          name: "",
          whatsapp: "",
          age: "",
          gender: "",
          society: "",
        })
      } else {
        toast({
          title: "Error",
          description: result.message,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit form. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="relative min-h-[calc(100vh-4rem)] sm:min-h-screen flex items-center py-12 sm:py-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hindu-temple-festival-celebration-with-devotees.jpg"
          alt="Ramayan Shobha Yatra Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 sm:py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8 text-white">
            <p className="text-yellow-400 font-serif text-base sm:text-lg tracking-wide">For the 5th Time</p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance">
              Shri Ramayan <span className="text-orange-500">Shobha Yatra</span>
            </h1>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 flex-shrink-0" />
                <span className="text-lg sm:text-xl">25th January 2026</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 flex-shrink-0" />
                <span className="text-lg sm:text-xl">Rajasthan Apartment, Dwarka Sec 4</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              <Button
                size="lg"
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 w-full sm:w-auto"
              >
                Sponsor Us
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold px-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 bg-transparent w-full sm:w-auto"
              >
                Contact Us
              </Button>
            </div>
          </div>

          {/* Right Content - Glassmorphism Form */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6 text-center">
              Join the Bhakts
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white font-medium text-sm sm:text-base">
                  Name
                </Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="whatsapp" className="text-white font-medium text-sm sm:text-base">
                  WhatsApp Number
                </Label>
                <Input
                  id="whatsapp"
                  type="tel"
                  placeholder="Enter your WhatsApp number"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="age" className="text-white font-medium text-sm sm:text-base">
                  Age
                </Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Enter your age"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender" className="text-white font-medium text-sm sm:text-base">
                  Gender
                </Label>
                <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                  <SelectTrigger className="border-white/30 focus:bg-white/30 text-white bg-background">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="society" className="text-white font-medium text-sm sm:text-base">
                  Society Name
                </Label>
                <Input
                  id="society"
                  placeholder="Enter your society name"
                  value={formData.society}
                  onChange={(e) => setFormData({ ...formData, society: e.target.value })}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white font-semibold py-5 sm:py-6 text-base sm:text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 disabled:opacity-50"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
