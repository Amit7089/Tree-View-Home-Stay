
import { MessageCircle } from 'lucide-react'

const WhatsAppButton = () => {
  // Replace with actual property WhatsApp number.
  const whatsappNumber = '91YOURNUMBER'

  const message = encodeURIComponent(
    'Hello Tree View Home Stay! I would like to know more about your rooms and services.'
  )

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Tree View Home Stay on WhatsApp"
      className="fixed bottom-6 right-5 sm:right-8 z-50 group flex items-center gap-3"
    >

      <span className="hidden sm:block bg-white shadow-xl rounded-full px-5 py-3 text-sm font-semibold text-[#294332] opacity-0 group-hover:opacity-100 transition-all">
        Chat With Us
      </span>

      <div className="relative">

        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-25" />

        <div className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebc59] shadow-xl flex items-center justify-center text-white transition-all hover:scale-110">
          <MessageCircle size={28} fill="white" strokeWidth={1.5} className="text-[#25D366]" />
        </div>

      </div>

    </a>
  )
}

export default WhatsAppButton
