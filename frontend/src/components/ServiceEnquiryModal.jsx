
import { useState } from 'react'
import { X, Send, MessageCircle } from 'lucide-react'

const WHATSAPP_NUMBER = '91YOURNUMBER'

const ServiceEnquiryModal = ({ service, onClose }) => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    message: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      alert('Please enter a valid 10-digit mobile number.')
      return
    }

    const message = `
Hello Tree View Home Stay!

I want to enquire about your service.

Service: ${service.title}
Name: ${form.name}
Mobile: ${form.phone}
Preferred Date: ${form.date || 'Not specified'}
Message: ${form.message || 'No additional message'}

Please share more details.
    `

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    onClose()
  }

  if (!service) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#10271b]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-lg overflow-hidden rounded-[28px] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-[#294332] px-6 py-7 text-white sm:px-8">
          <button
            onClick={onClose}
            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
            aria-label="Close enquiry form"
          >
            <X size={19} />
          </button>

          <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#d9c99c]">
            TREE VIEW HOME STAY
          </p>

          <h2 className="mt-3 font-serif text-3xl">
            Make an Enquiry
          </h2>

          <p className="mt-2 text-sm text-white/70">
            Service: {service.title}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-8">
          <div>
            <label className="mb-2 block text-xs font-semibold text-[#294332]">
              Full Name *
            </label>
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-[#e5e9df] bg-[#fafbf7] px-4 py-3 text-sm outline-none transition focus:border-[#78936a]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-[#294332]">
              Mobile Number *
            </label>
            <input
              required
              name="phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={form.phone}
              onChange={(e) =>
                setForm({
                  ...form,
                  phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                })
              }
              placeholder="10-digit mobile number"
              className="w-full rounded-xl border border-[#e5e9df] bg-[#fafbf7] px-4 py-3 text-sm outline-none transition focus:border-[#78936a]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-[#294332]">
              Preferred Date
            </label>
            <input
              type="date"
              name="date"
              min={new Date().toISOString().split('T')[0]}
              value={form.date}
              onChange={handleChange}
              className="w-full rounded-xl border border-[#e5e9df] bg-[#fafbf7] px-4 py-3 text-sm outline-none focus:border-[#78936a]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-[#294332]">
              Your Message
            </label>
            <textarea
              name="message"
              rows={3}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us what you need..."
              className="w-full resize-none rounded-xl border border-[#e5e9df] bg-[#fafbf7] px-4 py-3 text-sm outline-none focus:border-[#78936a]"
            />
          </div>

          <button
            type="submit"
            className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#294332] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#456b49]"
          >
            <MessageCircle size={18} />
            Send Enquiry on WhatsApp
            <Send size={15} />
          </button>

          <p className="text-center text-[11px] leading-5 text-[#899184]">
            Your enquiry will open in WhatsApp. You will need to send the message there.
          </p>
        </form>
      </div>
    </div>
  )
}

export default ServiceEnquiryModal
