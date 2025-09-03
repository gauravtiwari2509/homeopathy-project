'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X, Phone, Heart } from 'lucide-react'

export default function Navigation() {
    const pathname = usePathname()
    const [isOpen, setIsOpen] = useState(false)

    const navItems = [
        { href: '/', label: 'Home' },
        { href: '/about', label: 'About' },
        { href: '/services', label: 'Services' },
        { href: '/testimonials', label: 'Testimonials' },
        { href: '/location', label: 'Location' },
        { href: '/contact', label: 'Contact' },
    ]

    const handleWhatsApp = () => {
        const phoneNumber = '919876543210' // Replace with actual number
        const message = 'Hello, I would like to book an appointment with the doctor.'
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
        window.open(whatsappUrl, '_blank')
    }

    return (
        <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-green-500 rounded-lg flex items-center justify-center">
                            <Heart className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-800">Dr. Homeo Clinic</h1>
                            <p className="text-xs text-gray-500">Natural Healing Solutions</p>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`font-medium transition-colors duration-200 ${pathname === item.href
                                        ? 'text-primary-500 border-b-2 border-primary-500 pb-1'
                                        : 'text-gray-700 hover:text-primary-500'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <button
                            onClick={handleWhatsApp}
                            className="btn-primary flex items-center space-x-2"
                        >
                            <Phone size={18} />
                            <span>Book Now</span>
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 hover:text-primary-500 transition-colors"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="lg:hidden border-t bg-white">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`block px-3 py-2 rounded-md font-medium transition-colors ${pathname === item.href
                                            ? 'text-primary-500 bg-primary-50'
                                            : 'text-gray-700 hover:text-primary-500 hover:bg-gray-50'
                                        }`}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <button
                                onClick={() => {
                                    handleWhatsApp()
                                    setIsOpen(false)
                                }}
                                className="btn-primary flex items-center space-x-2 mx-3 mt-4"
                            >
                                <Phone size={18} />
                                <span>Book Now</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}
