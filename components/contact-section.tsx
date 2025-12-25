"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { submitContactForm } from "@/app/actions/submit-form"
import { useToast } from "@/hooks/use-toast"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const result = await submitContactForm(formData)

      if (result.success) {
        toast({
          title: "Success!",
          description: result.message,
        })
        // Reset form
        setFormData({
          name: "",
          phone: "",
          subject: "",
          message: "",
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
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 bg-orange-50">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('/hindu-temple-festival-celebration-with-devotees.jpg')",
        }}
      />
      <div className="relative container mx-auto px-4">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3 sm:mb-4 text-gray-900">
          Get in <span className="text-orange-600">Touch</span>
        </h2>
        <p className="text-center text-gray-600 mb-8 sm:mb-12 text-base sm:text-lg px-4">
          Have questions or want to sponsor? We'd love to hear from you!
        </p>

        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div className="space-y-2">
              <Label htmlFor="contact-name" className="text-gray-700 font-medium text-sm sm:text-base">
                Name
              </Label>
              <Input
                id="contact-name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="border-gray-300 focus:border-orange-500"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-phone" className="text-gray-700 font-medium text-sm sm:text-base">
                Phone Number
              </Label>
              <Input
                id="contact-phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="border-gray-300 focus:border-orange-500"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-subject" className="text-gray-700 font-medium text-sm sm:text-base">
                Subject
              </Label>
              <Select value={formData.subject} onValueChange={(value) => setFormData({ ...formData, subject: value })}>
                <SelectTrigger className="border-gray-300 focus:border-orange-500">
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sponsorship">Sponsorship Inquiry</SelectItem>
                  <SelectItem value="volunteer">Volunteer Registration</SelectItem>
                  <SelectItem value="general">General Query</SelectItem>
                  <SelectItem value="media">Media Coverage</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message" className="text-gray-700 font-medium text-sm sm:text-base">
                Message
              </Label>
              <Textarea
                id="contact-message"
                placeholder="Tell us more about your inquiry..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="border-gray-300 focus:border-orange-500 min-h-32"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white font-semibold py-5 sm:py-6 text-base sm:text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 disabled:opacity-50"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
