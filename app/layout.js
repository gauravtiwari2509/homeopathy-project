import './globals.css'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import Navigation from '@/components/Navigation'

export const metadata = {
  title: 'Dr. Homeo Clinic - Natural Healing Solutions',
  description: 'Professional homeopathy clinic providing natural, gentle, and effective healing solutions for over 15 years.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <Navigation />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
