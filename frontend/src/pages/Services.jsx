
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Leaf,
  MapPin,
  Sparkles,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SectionHeading from '../components/SectionHeading'
import ServiceEnquiryModal from '../components/ServiceEnquiryModal'
import { services } from '../data/services'

const Services = () => {
  const [selectedService, setSelectedService] = useState(null)

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#fafbf7]">

        {/* HERO SECTION */}
        <section className="relative flex min-h-[390px] items-center overflow-hidden sm:min-h-[460px] lg:min-h-[520px]">
          <img
            src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=85&w=1800"
            alt="Peaceful nature surroundings"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#10271b]/95 via-[#183321]/75 to-[#10271b]/30" />

          <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#78936a]/20 blur-[90px]" />

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 lg:px-8"
          >
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-semibold tracking-wider text-white backdrop-blur-md sm:text-xs">
                <Sparkles size={14} className="text-[#d9c99c]" />
                COMFORT • NATURE • HOSPITALITY
              </div>

              <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#d9c99c]">
                TREE VIEW HOME STAY
              </p>

              <h1 className="font-serif text-5xl leading-tight text-white sm:text-6xl lg:text-7xl">
                Thoughtful
                <br />
                Services for
                <span className="italic text-[#d9c99c]"> Your Stay.</span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
                Discover our services and make your Khajuraho journey
                comfortable, convenient and memorable.
              </p>

              <div className="mt-7 flex items-center gap-2 text-sm text-white/75">
                <MapPin size={17} className="text-[#d9c99c]" />
                Khajuraho, Madhya Pradesh, India
              </div>
            </div>
          </motion.div>

          <div className="absolute bottom-0 h-20 w-full bg-gradient-to-t from-[#fafbf7] to-transparent" />
        </section>

        {/* INTRO SECTION */}
        <section className="px-5 pb-10 pt-12 sm:pt-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Discover Our Services"
              title="Everything for"
              highlight="A Better Stay."
              description="Explore the services available at Tree View Home Stay. View complete details or send an enquiry directly."
            />
          </div>
        </section>

        {/* SERVICES GRID */}
        <section className="px-4 pb-20 sm:px-5 lg:px-8 lg:pb-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              const isRoomService = service.id === 'room-services'

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 2) * 0.08,
                  }}
                  className="group overflow-hidden rounded-[26px] border border-[#e7ebdf] bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#294332]/10"
                >
                  {/* SERVICE IMAGE */}
                  <div className="relative h-[210px] overflow-hidden sm:h-[245px]">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#10271b]/70 via-transparent to-black/10" />

                    <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-[#294332]/70 px-4 py-2 text-[10px] font-bold tracking-widest text-white backdrop-blur-md">
                      SERVICE {service.number}
                    </span>

                    <div className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-lg">
                      <Icon
                        size={27}
                        className="text-[#52764d]"
                        strokeWidth={1.8}
                      />
                    </div>

                    <span className="absolute bottom-7 right-5 text-[10px] font-semibold tracking-widest text-white">
                      TREE VIEW EXPERIENCE
                    </span>
                  </div>

                  {/* SERVICE CONTENT */}
                  <div className="p-5 sm:p-7">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#78936a] sm:text-xs">
                      {service.subtitle}
                    </p>

                    <h2 className="font-serif text-2xl font-semibold text-[#294332] sm:text-3xl">
                      {service.title}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-[#7d887b]">
                      {service.description}
                    </p>

                    {/* FEATURES */}
                    <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#edf0e9] pt-5 sm:grid-cols-2">
                      {service.features.slice(0, 4).map((feature) => (
                        <div
                          key={feature}
                          className="flex items-start gap-2.5 text-xs leading-5 text-[#596a57] sm:text-[13px]"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#eaf0e5]">
                            <Check
                              size={10}
                              className="text-[#52764d]"
                            />
                          </span>

                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="mt-7">
                      {isRoomService ? (
                        <Link
                          to="/rooms"
                          className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#294332] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#456b49]"
                        >
                          Explore Now
                          <ArrowUpRight size={18} />
                        </Link>
                      ) : (
                        <div className="grid grid-cols-2 gap-3">
                          <Link
                            to={`/services/${service.id}`}
                            className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-[#456b49]/25 bg-white px-3 py-3 text-xs font-bold text-[#456b49] transition hover:bg-[#edf2e9] sm:text-sm"
                          >
                            View Details
                            <ArrowUpRight size={16} />
                          </Link>

                          <button
                            type="button"
                            onClick={() => setSelectedService(service)}
                            className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#294332] px-3 py-3 text-xs font-bold text-white transition hover:bg-[#456b49] sm:text-sm"
                          >
                            Make Enquiry
                            <ArrowRight size={16} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="bg-[#294332] px-5 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
              <Leaf size={27} className="text-[#d9c99c]" />
            </div>

            <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#d9c99c]">
              WE ARE HERE FOR YOU
            </p>

            <h2 className="font-serif text-3xl leading-tight text-white sm:text-5xl">
              Need Help Planning
              <span className="italic text-[#d9c99c]"> Your Stay?</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/65 sm:text-base">
              Contact us for room enquiries, transport, sightseeing and other
              available services.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-[#d9c99c] px-8 py-3.5 text-sm font-bold text-[#294332] transition hover:-translate-y-1 hover:bg-white"
              >
                Contact Us
                <ArrowRight size={18} />
              </Link>

              <button
                type="button"
                onClick={() => setSelectedService(services[0])}
                className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full border border-white/30 px-8 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Make an Enquiry
                <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ENQUIRY MODAL */}
      {selectedService && (
        <ServiceEnquiryModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}

      <Footer />
    </>
  )
}

export default Services
