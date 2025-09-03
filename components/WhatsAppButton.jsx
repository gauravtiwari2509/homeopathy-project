'use client'

import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
    const handleWhatsApp = () => {
        const phoneNumber = '919876543210' // Replace with actual number
        const message = 'Hello, I would like to book an appointment with the doctor.'
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
        window.open(whatsappUrl, '_blank')
    }

    return (
        <button
            onClick={handleWhatsApp}
            className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50"
            aria-label="Book appointment via WhatsApp"
        >
            <MessageCircle size={28} />
        </button>
    )
}
