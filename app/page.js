"use client"
import Link from 'next/link'
import { ArrowRight, Award, Users, Heart, Star, Shield, Clock, CheckCircle } from 'lucide-react'

export default function Homepage() {
  const handleWhatsApp = () => {
    const phoneNumber = '919876543210' // isko apna number se change kar dijiyega
    const message = 'Hello, I would like to book an appointment with the doctor.'
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}` //link ye sb bhi dekh lijiyega
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div>
      <section className="bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                  Natural Healing with
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-green-500"> Homeopathy</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Experience gentle, effective treatment with Dr. [Your Name], a certified homeopathic physician
                  with over 15 years of experience in natural healing and holistic wellness.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleWhatsApp}
                  className="btn-primary text-center"
                >
                  Book Appointment via WhatsApp
                </button>
                <Link href="/about" className="btn-secondary text-center">
                  Learn About Our Approach
                </Link>
              </div>

              <div className="flex items-center space-x-6 pt-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <span className="text-gray-600">15+ Years Experience</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <span className="text-gray-600">2000+ Happy Patients</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&h=600&fit=crop"
                  alt="Dr. Homeopathy Consultation"
                  className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/20 to-green-500/20 rounded-2xl transform translate-x-4 translate-y-4 -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-green-500 rounded-full flex items-center justify-center">
                  <Award className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">15+</h3>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">2000+</h3>
              <p className="text-gray-600">Happy Patients</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">95%</h3>
              <p className="text-gray-600">Success Rate</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                  <Star className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">4.9</h3>
              <p className="text-gray-600">Patient Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Specialties</h2>
            <p className="section-subtitle">
              We offer comprehensive homeopathic treatment for various health conditions using natural, gentle, and effective remedies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Respiratory Disorders</h3>
              <p className="text-gray-600 mb-4">
                Effective treatment for asthma, allergies, chronic cough, sinusitis, and various breathing problems using natural remedies.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Asthma & Bronchitis</li>
                <li>• Allergic Rhinitis</li>
                <li>• Chronic Cough</li>
              </ul>
            </div>

            <div className="card text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Skin Conditions</h3>
              <p className="text-gray-600 mb-4">
                Natural healing approach for eczema, psoriasis, acne, dermatitis, and various chronic skin disorders.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Eczema & Psoriasis</li>
                <li>• Acne & Pimples</li>
                <li>• Chronic Skin Rashes</li>
              </ul>
            </div>

            <div className="card text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Digestive Issues</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive treatment for IBS, acid reflux, gastritis, constipation, and various digestive problems.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• IBS & Gastritis</li>
                <li>• Acid Reflux</li>
                <li>• Chronic Constipation</li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-primary inline-flex items-center space-x-2">
              <span>View All Services</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Why Choose Homeopathy?</h2>
            <p className="section-subtitle">
              Discover the benefits of natural healing with our holistic approach to healthcare
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <Shield className="w-8 h-8 text-primary-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Safe & Natural</h3>
                <p className="text-gray-600">No side effects, gentle on the body, suitable for all ages including children and elderly.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <Heart className="w-8 h-8 text-primary-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Holistic Approach</h3>
                <p className="text-gray-600">Treats the person as a whole, addressing root causes rather than just symptoms.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <Clock className="w-8 h-8 text-primary-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Long-lasting Results</h3>
                <p className="text-gray-600">Provides lasting healing by strengthening the body's natural defense mechanisms.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-r from-primary-500 to-green-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Healing Journey?</h2>
          <p className="text-xl mb-8 opacity-90">
            Book your consultation today and take the first step towards natural healing and lasting wellness.
          </p>
          <button
            onClick={handleWhatsApp}
            className="bg-white text-primary-500 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
          >
            <span>Book Your Appointment Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  )
}
