
import { useState } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  ArrowUpRight
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SectionHeading from '../components/SectionHeading'

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const message = `
Hello Tree View Home Stay!

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Subject: ${form.subject}

Message:
${form.message}
    `

    const whatsappNumber = '91YOURNUMBER'

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Location',
      description: 'Khajuraho, Madhya Pradesh, India'
    },
    {
      icon: Phone,
      title: 'Phone & WhatsApp',
      description: 'Contact us for booking enquiries'
    },
    {
      icon: Mail,
      title: 'Email Address',
      description: 'Email details will be updated soon'
    },
    {
      icon: Clock,
      title: 'Guest Assistance',
      description: 'Contact us for availability and assistance'
    }
  ]

  return (
    <>
      <Navbar />

      <main>

        {/* HERO */}
        <section className="relative h-[360px] md:h-[440px] flex items-center justify-center">

          <img
            src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=85&w=1800"
            alt="Tree View Home Stay"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-[#172c20]/75" />

          <div className="relative text-center px-5">

            <p className="text-[#d9c99c] uppercase tracking-[5px] text-xs mb-5">
              We Would Love to Hear From You
            </p>

            <h1 className="text-white text-5xl md:text-7xl font-serif">
              Contact <span className="italic text-[#d9c99c]">Us</span>
            </h1>

            <p className="text-white/75 mt-5">
              We are here to help make your journey memorable.
            </p>

          </div>

        </section>

        {/* CONTACT INFO */}
        <section className="py-20 bg-[#fafbf7]">

          <div className="max-w-7xl mx-auto px-5 lg:px-8">

            <SectionHeading
              eyebrow="Get In Touch"
              title="We Are Always"
              highlight="Happy to Help."
              description="Have a question about rooms, transport or local tours? Get in touch with us."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

              {contactInfo.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="bg-white p-7 rounded-3xl border border-[#e9ede4] text-center hover:-translate-y-2 hover:shadow-lg transition-all"
                  >

                    <div className="w-14 h-14 rounded-2xl bg-[#edf2e9] flex items-center justify-center mx-auto">
                      <Icon size={25} className="text-[#52764d]" />
                    </div>

                    <h3 className="text-lg font-semibold text-[#294332] mt-5">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-3 leading-6">
                      {item.description}
                    </p>

                  </div>
                )
              })}

            </div>

          </div>

        </section>

        {/* CONTACT FORM */}
        <section className="py-20 bg-[#f0f3eb]">

          <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">

            <div>

              <p className="text-xs font-bold uppercase tracking-[4px] text-[#78936a]">
                Let's Connect
              </p>

              <h2 className="text-4xl sm:text-5xl font-serif text-[#294332] mt-5 leading-tight">
                Send Us a
                <span className="italic text-[#78936a]"> Message.</span>
              </h2>

              <p className="text-gray-500 leading-8 mt-6 max-w-lg">
                We would be happy to assist you with accommodation,
                local sightseeing, transport and other available services.
                Send us your message and we will get back to you.
              </p>

              <div className="mt-9">

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Khajuraho+Madhya+Pradesh+India"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-[#294332] text-white px-7 py-4 rounded-full hover:bg-[#456b49] transition-all"
                >
                  <MapPin size={19} />
                  Explore Khajuraho on Maps
                  <ArrowUpRight size={17} />
                </a>

              </div>

            </div>

            <div className="bg-white p-7 sm:p-10 rounded-[30px] shadow-sm">

              <h3 className="text-2xl font-serif text-[#294332] mb-8">
                Send an Enquiry
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="block text-sm font-semibold text-[#405342] mb-2">
                    Your Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    placeholder="Enter your name"
                    className="w-full px-5 py-4 rounded-xl border border-[#e2e8dc] outline-none focus:border-[#52764d]"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-sm font-semibold text-[#405342] mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Your email"
                      className="w-full px-5 py-4 rounded-xl border border-[#e2e8dc] outline-none focus:border-[#52764d]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#405342] mb-2">
                      Phone Number *
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      maxLength={10}
                      inputMode="numeric"
                      pattern="[6-9][0-9]{9}"
                      placeholder="10 digit number"
                      className="w-full px-5 py-4 rounded-xl border border-[#e2e8dc] outline-none focus:border-[#52764d]"
                    />
                  </div>

                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#405342] mb-2">
                    Subject
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    maxLength={150}
                    placeholder="What is your enquiry about?"
                    className="w-full px-5 py-4 rounded-xl border border-[#e2e8dc] outline-none focus:border-[#52764d]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#405342] mb-2">
                    Your Message *
                  </label>

                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    maxLength={1000}
                    rows="5"
                    placeholder="Write your message here..."
                    className="w-full px-5 py-4 rounded-xl border border-[#e2e8dc] outline-none focus:border-[#52764d] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-[#456b49] hover:bg-[#294c32] text-white py-4 rounded-xl font-bold transition-all"
                >
                  <Send size={19} />
                  Send Message on WhatsApp
                </button>

              </form>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  )
}

export default Contact
