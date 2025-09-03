"use client"
import { Star, Quote } from 'lucide-react'

export default function Testimonials() {
    const testimonials = [
        {
            name: "Priya Sharma",
            age: 35,
            condition: "Chronic Asthma",
            rating: 5,
            image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
            testimonial: "I had been suffering from chronic asthma for over 10 years. After just 4 months of homeopathic treatment with Dr. [Name], my breathing has improved tremendously. I rarely need my inhaler now and feel much more energetic.",
            treatment: "6 months",
            location: "Mumbai"
        },
        {
            name: "Rajesh Kumar",
            age: 42,
            condition: "Digestive Issues",
            rating: 5,
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
            testimonial: "My gastritis and acid reflux problems were making my life miserable. The gentle homeopathic treatment not only cured my digestive issues but also improved my overall health. The doctor's approach is truly holistic.",
            treatment: "3 months",
            location: "Delhi"
        },
        {
            name: "Sunita Patel",
            age: 28,
            condition: "PCOS",
            rating: 5,
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
            testimonial: "Struggling with PCOS for years, I was losing hope. Dr. [Name]'s homeopathic treatment helped regulate my cycles and reduced my symptoms significantly. I'm now planning to start a family with confidence.",
            treatment: "8 months",
            location: "Pune"
        },
        {
            name: "Arjun Singh",
            age: 45,
            condition: "Chronic Skin Issues",
            rating: 5,
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
            testimonial: "My eczema was so severe that I couldn't wear certain clothes. After homeopathic treatment, my skin is completely clear. The natural approach worked when nothing else did. Highly recommend!",
            treatment: "5 months",
            location: "Bangalore"
        },
        {
            name: "Meera Joshi",
            age: 52,
            condition: "Anxiety & Stress",
            rating: 5,
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
            testimonial: "Work stress was affecting my sleep and mental health. The homeopathic remedies not only helped with my anxiety but also improved my sleep quality. I feel much more balanced and peaceful now.",
            treatment: "4 months",
            location: "Chennai"
        },
        {
            name: "Vikram Agarwal",
            age: 38,
            condition: "Migraine",
            rating: 5,
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
            testimonial: "Severe migraines were disrupting my work and family life. Dr. [Name]'s treatment reduced both the frequency and intensity of my headaches. I haven't had a severe migraine in months!",
            treatment: "6 months",
            location: "Hyderabad"
        },
        {
            name: "Kavita Reddy",
            age: 31,
            condition: "Thyroid Issues",
            rating: 5,
            image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face",
            testimonial: "My thyroid levels are now completely normal after homeopathic treatment. What I love most is that there are no side effects, and I feel healthier overall. The doctor's care and attention to detail is exceptional.",
            treatment: "7 months",
            location: "Kolkata"
        },
        {
            name: "Ankit Gupta",
            age: 29,
            condition: "Allergic Rhinitis",
            rating: 5,
            image: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=100&h=100&fit=crop&crop=face",
            testimonial: "Seasonal allergies were making my life miserable every year. The preventive homeopathic treatment has been amazing - this is the first year I didn't suffer from severe allergic reactions. Thank you!",
            treatment: "3 months",
            location: "Jaipur"
        },
        {
            name: "Deepika Iyer",
            age: 26,
            condition: "Acne & Hormonal Issues",
            rating: 5,
            image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
            testimonial: "Adult acne was affecting my confidence badly. The homeopathic treatment not only cleared my skin but also balanced my hormones. My skin has never looked better, and I feel so much more confident now.",
            treatment: "4 months",
            location: "Ahmedabad"
        }
    ]

    const handleWhatsApp = () => {
        const phoneNumber = '919876543210'
        const message = 'Hello, I read the testimonials and would like to book an appointment for homeopathic treatment.'
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
        window.open(whatsappUrl, '_blank')
    }

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary-50 to-green-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Patient <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-green-500">Testimonials</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Read inspiring stories from our patients who have experienced the healing power of homeopathy.
                        Their journey to better health can inspire yours too.
                    </p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="section bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold text-primary-600 mb-2">2000+</div>
                            <div className="text-gray-600">Happy Patients</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
                            <div className="text-gray-600">Success Rate</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-blue-600 mb-2">4.9</div>
                            <div className="text-gray-600">Average Rating</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-purple-600 mb-2">15+</div>
                            <div className="text-gray-600">Years Experience</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Grid */}
            <section className="section bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="card group">
                                <div className="flex items-center space-x-4 mb-4">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-16 h-16 rounded-full object-cover"
                                    />
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                                        <p className="text-gray-600 text-sm">Age: {testimonial.age} • {testimonial.location}</p>
                                        <div className="flex items-center space-x-1 mt-1">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <span className="inline-block bg-primary-100 text-primary-700 text-xs px-3 py-1 rounded-full">
                                        {testimonial.condition}
                                    </span>
                                    <span className="inline-block bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full ml-2">
                                        Treatment: {testimonial.treatment}
                                    </span>
                                </div>

                                <div className="relative">
                                    <Quote className="absolute -top-2 -left-2 w-8 h-8 text-primary-200" />
                                    <p className="text-gray-700 italic pl-6 leading-relaxed">
                                        "{testimonial.testimonial}"
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section bg-gradient-to-r from-primary-500 to-green-500 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">Your Healing Journey Starts Here</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Join thousands of satisfied patients who have experienced the gentle power of homeopathy.
                        Book your consultation today and start your path to natural healing.
                    </p>
                    <button
                        onClick={handleWhatsApp}
                        className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
                    >
                        Book Your Consultation Now
                    </button>
                </div>
            </section>

            {/* Video Testimonials Placeholder */}
            <section className="section bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title">Video Testimonials</h2>
                        <p className="section-subtitle">
                            Watch our patients share their success stories in their own words
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map((item, index) => (
                            <div key={index} className="bg-gray-100 rounded-lg aspect-video flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </div>
                                    <p className="text-gray-600">Video Testimonial #{item}</p>
                                    <p className="text-sm text-gray-500">Coming Soon</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
