import { Phone, MapPin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 border-t-4 border-yellow-400 text-white">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* About */}
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-yellow-400">About Us</h3>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              The Shri Ramayan Shobha Yatra is an annual celebration of devotion, culture, and community. Join us in
              spreading the eternal message of Lord Ram.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-yellow-400">Quick Links</h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <a href="#home" className="text-gray-300 hover:text-orange-500 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-300 hover:text-orange-500 transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#volunteer" className="text-gray-300 hover:text-orange-500 transition-colors">
                  Volunteer
                </a>
              </li>
              <li>
                <a href="#sponsor" className="text-gray-300 hover:text-orange-500 transition-colors">
                  Sponsor Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-yellow-400">Contact Info</h3>
            <div className="space-y-3 text-sm sm:text-base">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 mt-1 flex-shrink-0" />
                <span className="text-gray-300">+91 96544 33797</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 mt-1 flex-shrink-0" />
                <span className="text-gray-300">info@ramyaatra.org</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 mt-1 flex-shrink-0" />
                <span className="text-gray-300">Rajasthan Apartment, Dwarka Sector 4, New Delhi</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 sm:pt-8 text-center">
          <p className="text-sm sm:text-base text-gray-400">
            © 2025 Shri Ramayan Shobha Yatra Committee. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
