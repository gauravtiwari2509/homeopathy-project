'use client'

import { MapPin, Phone, Clock, ArrowRight, Car, Train } from 'lucide-react'

export default function Location() {
    const handleWhatsApp = () => {
        const phoneNumber = '919876543210'
        const message = 'Hello, I would like to get directions to the clinic and book an appointment.'
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
        window.open(whatsappUrl, '_blank')
    }

    const handleDirections = () => {
        const address = "123 Health Street, Medical District, City, State 400001"
        const googleMapsUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}`
        window.open(googleMapsUrl, '_blank')
    }

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary-50 to-green-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Visit Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-green-500">Clinic</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Our clinic is conveniently located in the heart of the medical district,
                        easily accessible by public transport and with ample parking facilities.
                    </p>
                </div>
            </section>

            <section className="section bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Map Section */}
                        <div className="space-y-6">
                            <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center">
                                <div className="text-center">
                                    <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold text-gray-700 mb-2">Interactive Map</h3>
                                    <p className="text-gray-500 mb-4">
                                        Click the button below to open Google Maps for detailed directions
                                    </p>
                                    <button
                                        onClick={handleDirections}
                                        className="btn-primary inline-flex items-center space-x-2"
                                    >
                                        <ArrowRight className="w-5 h-5" />
                                        <span>Get Directions</span>
                                    </button>
                                </div>
                            </div>

                            {/* Landmark Information */}
                            <div className="card">
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Nearby Landmarks</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-3">
                                        <MapPin className="w-5 h-5 text-primary-500" />
                                        <span className="text-gray-700">City General Hospital - 2 min walk</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <MapPin className="w-5 h-5 text-green-500" />
                                        <span className="text-gray-700">Medical Plaza - Same building</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <MapPin className="w-5 h-5 text-blue-500" />
                                        <span className="text-gray-700">Metro Station - 5 min walk</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <MapPin className="w-5 h-5 text-purple-500" />
                                        <span className="text-gray-700">Shopping Mall - 3 min walk</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Location Details */}
                        <div className="space-y-8">
                            {/* Address & Contact */}
                            <div className="card">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Clinic Information</h2>

                                <div className="space-y-6">
                                    <div className="flex items-start space-x-4">
                                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <MapPin className="w-6 h-6 text-primary-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                                            <p className="text-gray-700">Dr. Homeo Clinic</p>
                                            <p className="text-gray-700">123 Health Street, 3rd Floor</p>
                                            <p className="text-gray-700">Medical District</p>
                                            <p className="text-gray-700">City, State - 400001</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4">
                                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Phone className="w-6 h-6 text-green-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 mb-1">Contact</h3>
                                            <p className="text-gray-700">Phone: +91 98765 43210</p>
                                            <p className="text-gray-700">Email: info@drhomeoclinic.com</p>
                                            <p className="text-gray-700">WhatsApp: +91 98765 43210</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4">
                                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Clock className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 mb-1">Opening Hours</h3>
                                            <div className="space-y-1">
                                                <p className="text-gray-700">Monday - Saturday: 9:00 AM - 7:00 PM</p>
                                                <p className="text-gray-700">Sunday: 10:00 AM - 2:00 PM</p>
                                                <p className="text-red-600 text-sm font-medium">Closed on Public Holidays</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t border-gray-200">
                                    <button
                                        onClick={handleWhatsApp}
                                        className="w-full btn-primary"
                                    >
                                        Book Appointment via WhatsApp
                                    </button>
                                </div>
                            </div>

                            {/* Transportation */}
                            <div className="card">
                                <h3 className="text-xl font-semibold text-gray-900 mb-6">How to Reach Us</h3>

                                <div className="space-y-6">
                                    <div className="flex items-start space-x-4">
                                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Train className="w-5 h-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900">By Metro/Train</h4>
                                            <p className="text-gray-600 text-sm">
                                                Take the Blue Line to Medical District Station.
                                                The clinic is a 5-minute walk from Exit 2.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4">
                                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Car className="w-5 h-5 text-green-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900">By Car</h4>
                                            <p className="text-gray-600 text-sm">
                                                Free parking available in the building basement.
                                                Paid street parking also available nearby.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4">
                                        <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900">By Bus</h4>
                                            <p className="text-gray-600 text-sm">
                                                Bus routes 45, 67, and 89 stop at Medical District.
                                                The clinic is 2 minutes from the bus stop.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Clinic Features */}
            <section className="section bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title">Clinic Facilities</h2>
                        <p className="section-subtitle">
                            Our modern clinic is designed to provide you with a comfortable and healing environment
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Modern Infrastructure</h3>
                            <p className="text-gray-600 text-sm">State-of-the-art clinic with modern amenities</p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Comfortable Waiting Area</h3>
                            <p className="text-gray-600 text-sm">Spacious and relaxing environment for patients</p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Car className="w-8 h-8 text-blue-600" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Free Parking</h3>
                            <p className="text-gray-600 text-sm">Complimentary parking facility available</p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Safe & Hygienic</h3>
                            <p className="text-gray-600 text-sm">Maintained with highest hygiene standards</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
