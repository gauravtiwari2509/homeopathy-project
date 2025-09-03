import { MapPin, Phone, Mail, Clock, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-green-500 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Dr. Homeo Clinic</h3>
                <p className="text-sm text-gray-400">Natural Healing</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Providing natural healing solutions through homeopathy for over 15 years. 
              Your health is our priority.
            </p>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-400" />
                <span className="text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-400" />
                <span className="text-gray-300">info@drhomeoclinic.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-400 mt-0.5" />
                <span className="text-gray-300">123 Health Street, Medical District, City - 400001</span>
              </div>
            </div>
          </div>

          {/* Clinic Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Clinic Hours</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-primary-400" />
                <div>
                  <p className="text-gray-300">Mon - Sat</p>
                  <p className="text-sm text-gray-400">9:00 AM - 7:00 PM</p>
                </div>
              </div>
              <div className="ml-8">
                <p className="text-gray-300">Sunday</p>
                <p className="text-sm text-gray-400">10:00 AM - 2:00 PM</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <div className="space-y-2">
              <a href="/about" className="block text-gray-400 hover:text-white transition-colors">About Dr.</a>
              <a href="/services" className="block text-gray-400 hover:text-white transition-colors">Our Services</a>
              <a href="/contact" className="block text-gray-400 hover:text-white transition-colors">Book Appointment</a>
              <a href="/location" className="block text-gray-400 hover:text-white transition-colors">Find Us</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2024 Dr. Homeo Clinic. All rights reserved. | 
            <span className="text-primary-400"> Natural Healing, Lasting Wellness</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
