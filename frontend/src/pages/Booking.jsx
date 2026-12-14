
import { useState } from 'react'
import {
  CalendarDays,
  Users,
  Phone,
  MessageCircle,
  CheckCircle2,
  TreePine
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    service: 'Room Booking',
    message: ''
  })

  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))

    setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setError('Please enter a valid 10-digit Indian mobile number.')
      return
    }

    if (
      formData.checkOut &&
      formData.checkIn &&
      formData.checkOut <= formData.checkIn
    ) {
      setError('Check-out date must be after check-in date.')
      return
    }

    const message = `
Hello Tree View Home Stay!

I would like to make an enquiry.

Name: ${formData.name}
Phone: ${formData.phone}
Check-in: ${formData.checkIn || 'Not specified'}
Check-out: ${formData.checkOut || 'Not specified'}
Guests: ${formData.guests}
Service: ${formData.service}

Additional Message:
${formData.message || 'No additional message'}

Please share availability and pricing details.

Thank you!
    `

    // Replace with the actual homestay WhatsApp number.
    const whatsappNumber = '91YOURNUMBER'

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

    window.open(whatsappURL, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <Navbar />

      <main className="bg-[#fafbf7]">

        {/* HERO */}
        <section className="relative h-[330px] md:h-[400px] flex items-center justify-center">

          <img
            src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=85&w=1800"
            alt="Comfortable accommodation"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-[#172c20]/75" />

          <div className="relative text-center px-5">

            <p className="text-[#d9c99c] text-xs tracking-[5px] uppercase mb-5">
              Your Journey Begins Here
            </p>

            <h1 className="text-white text-5xl md:text-6xl font-serif">
              Book Your <span className="italic text-[#d9c99c]">Stay</span>
            </h1>

            <p className="text-white/75 mt-5">
              Tell us about your visit. We will assist you.
            </p>

          </div>

        </section>

        {/* BOOKING FORM */}
        <section className="py-16 lg:py-24 px-5">

          <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10 items-start">

            {/* LEFT INFORMATION */}
            <div className="lg:col-span-2 lg:sticky lg:top-28">

              <div className="bg-[#294332] rounded-[30px] p-8 lg:p-10 text-white">

                <TreePine size={42} className="text-[#d9c99c] mb-7" />

                <p className="text-[#d9c99c] uppercase tracking-[4px] text-xs">
                  Tree View Home Stay
                </p>

                <h2 className="text-4xl font-serif mt-5 leading-tight">
                  Let's Plan Your
                  <span className="italic text-[#d9c99c]"> Visit.</span>
                </h2>

                <p className="text-white/65 leading-7 text-sm mt-6">
                  Share your travel details with us. Our team can
                  assist you with accommodation, local tours,
                  transport and other available services.
                </p>

                <div className="border-t border-white/15 mt-9 pt-7 space-y-5">

                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-[#d9c99c]" size={20} />
                    <span className="text-sm text-white/80">
                      Room Booking Enquiries
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-[#d9c99c]" size={20} />
                    <span className="text-sm text-white/80">
                      Local Tour Assistance
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-[#d9c99c]" size={20} />
                    <span className="text-sm text-white/80">
                      Transport Arrangements
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <MessageCircle className="text-[#d9c99c]" size={20} />
                    <span className="text-sm text-white/80">
                      WhatsApp Enquiry
                    </span>
                  </div>

                </div>

              </div>

            </div>

            {/* FORM */}
            <div className="lg:col-span-3 bg-white rounded-[30px] p-6 sm:p-9 shadow-sm border border-[#e9ede4]">

              <div className="mb-9">
                <p className="text-xs uppercase tracking-[4px] text-[#78936a] font-bold">
                  Booking Enquiry
                </p>

                <h2 className="text-3xl font-serif text-[#294332] mt-3">
                  Your Travel Details
                </h2>

                <p className="text-gray-500 text-sm mt-3">
                  Fill in the details below to send your enquiry.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* NAME */}
                <div>
                  <label className="block text-sm font-semibold text-[#405342] mb-2">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    maxLength={100}
                    className="w-full px-5 py-4 rounded-xl border border-[#e2e8dc] outline-none focus:border-[#52764d] focus:ring-2 focus:ring-[#52764d]/10 transition-all"
                  />
                </div>

                {/* PHONE */}
                <div>
                  <label className="block text-sm font-semibold text-[#405342] mb-2">
                    Mobile Number *
                  </label>

                  <div className="flex border border-[#e2e8dc] rounded-xl overflow-hidden focus-within:border-[#52764d]">

                    <span className="px-4 flex items-center bg-[#f0f3eb] text-sm text-[#526252]">
                      +91
                    </span>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10 digit mobile number"
                      required
                      maxLength={10}
                      inputMode="numeric"
                      className="w-full px-4 py-4 outline-none"
                    />

                  </div>
                </div>

                {/* DATES */}
                <div className="grid sm:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-sm font-semibold text-[#405342] mb-2">
                      Check-in Date
                    </label>

                    <div className="relative">
                      <CalendarDays size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#78936a]" />

                      <input
                        type="date"
                        name="checkIn"
                        value={formData.checkIn}
                        onChange={handleChange}
                        min={new Date().toLocaleDateString('en-CA')}
                        className="w-full pl-11 pr-3 py-4 rounded-xl border border-[#e2e8dc] outline-none focus:border-[#52764d]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#405342] mb-2">
                      Check-out Date
                    </label>

                    <div className="relative">
                      <CalendarDays size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#78936a]" />

                      <input
                        type="date"
                        name="checkOut"
                        value={formData.checkOut}
                        onChange={handleChange}
                        min={formData.checkIn || new Date().toLocaleDateString('en-CA')}
                        className="w-full pl-11 pr-3 py-4 rounded-xl border border-[#e2e8dc] outline-none focus:border-[#52764d]"
                      />
                    </div>
                  </div>

                </div>

                {/* GUESTS */}
                <div>
                  <label className="block text-sm font-semibold text-[#405342] mb-2">
                    Number of Guests
                  </label>

                  <div className="relative">
                    <Users size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#78936a]" />

                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-4 rounded-xl border border-[#e2e8dc] bg-white outline-none focus:border-[#52764d]"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
                        <option key={number} value={number}>
                          {number} {number === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* SERVICE */}
                <div>
                  <label className="block text-sm font-semibold text-[#405342] mb-2">
                    Select Service
                  </label>

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-xl border border-[#e2e8dc] bg-white outline-none focus:border-[#52764d]"
                  >
                    <option>Room Booking</option>
                    <option>Transport Services</option>
                    <option>Khajuraho Temple Tour</option>
                    <option>Food & Soft Drinks</option>
                    <option>Flight & Train Tickets</option>
                    <option>Laundry Services</option>
                    <option>Other Enquiry</option>
                  </select>
                </div>

                {/* MESSAGE */}
                <div>
                  <label className="block text-sm font-semibold text-[#405342] mb-2">
                    Additional Message
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    maxLength={1000}
                    placeholder="Tell us about your requirements..."
                    className="w-full px-5 py-4 rounded-xl border border-[#e2e8dc] outline-none focus:border-[#52764d] resize-none"
                  />
                </div>

                {error && (
                  <p className="text-red-600 text-sm" role="alert">
                    {error}
                  </p>
                )}

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-[#456b49] hover:bg-[#294c32] text-white py-5 rounded-xl font-bold transition-all shadow-lg shadow-green-900/10"
                >
                  <MessageCircle size={20} />
                  Send Enquiry on WhatsApp
                </button>

                <p className="text-center text-xs text-gray-400">
                  Your enquiry will be prepared in WhatsApp. Booking is
                  confirmed only after availability is checked by the property.
                </p>

              </form>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  )
}

export default Booking
