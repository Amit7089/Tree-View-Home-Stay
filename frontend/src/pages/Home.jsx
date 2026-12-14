
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

import {
  BedDouble,
  CarFront,
  Landmark,
  Utensils,
  Plane,
  Shirt,
  ArrowRight,
  ArrowUpRight,
  Leaf,
  MapPin,
  Heart,
  ShieldCheck,
  Sparkles,
  TreePine,
  CheckCircle2
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'

const services = [
  {
    icon: BedDouble,
    title: 'Room Services',
    description: 'Enjoy a relaxing stay with comfortable accommodation and warm hospitality.',
    number: '01'
  },
  {
    icon: CarFront,
    title: 'Transport Services',
    description: 'Explore Khajuraho and nearby destinations with convenient transport assistance.',
    number: '02'
  },
  {
    icon: Landmark,
    title: 'Temple Tours',
    description: 'Discover the magnificent temples and rich heritage of Khajuraho.',
    number: '03'
  },
  {
    icon: Utensils,
    title: 'Food & Soft Drinks',
    description: 'Enjoy food and refreshing soft drinks during your stay.',
    number: '04'
  },
  {
    icon: Plane,
    title: 'Flight & Train Tickets',
    description: 'Get assistance with flight and train ticket booking arrangements.',
    number: '05'
  },
  {
    icon: Shirt,
    title: 'Laundry Services',
    description: 'Make your journey easier with convenient laundry assistance.',
    number: '06'
  }
]

const reasons = [
  {
    icon: Leaf,
    title: 'Peaceful Atmosphere',
    description: 'A welcoming place to relax and enjoy your time in Khajuraho.'
  },
  {
    icon: Heart,
    title: 'Warm Hospitality',
    description: 'Friendly assistance to make your stay comfortable and memorable.'
  },
  {
    icon: MapPin,
    title: 'Explore Khajuraho',
    description: 'Discover the heritage, culture and attractions of this beautiful destination.'
  },
  {
    icon: ShieldCheck,
    title: 'Travel Assistance',
    description: 'Helpful support for transport, tours and travel arrangements.'
  }
]

const welcomeHighlights = [
  'Comfortable accommodation',
  'Friendly hospitality and assistance',
  'Local sightseeing and travel support'
]

const Home = () => {
  return (
    <>
      <Navbar />

      <main className="overflow-hidden">

        {/* HERO SECTION */}
        <Hero />

        {/* PREMIUM WELCOME SECTION */}
        <section className="relative overflow-hidden bg-[#fafbf7] py-24 lg:py-32">

          {/* Decorative Background */}
          <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#e7eee2]/70 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#e7eee2]/50 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

            <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">

              {/* IMAGE SIDE */}
              <motion.div
                initial={{ opacity: 0, x: -45 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
                className="relative mx-auto w-full max-w-xl"
              >

                {/* Decorative Frame */}
                <div className="absolute -left-4 -top-4 h-full w-full rounded-[35px] border border-[#d9c99c] sm:-left-6 sm:-top-6" />

                {/* Main Image */}
                <div className="relative overflow-hidden rounded-[30px] shadow-2xl shadow-[#294332]/15">
                  <img
                    src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=85&w=1200&auto=format&fit=crop"
                    alt="Beautiful nature surroundings at Tree View Home Stay"
                    className="h-[420px] w-full object-cover transition-transform duration-1000 hover:scale-105 sm:h-[520px] lg:h-[570px]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#10271b]/30 via-transparent to-transparent" />

                  {/* Image Caption */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/15 p-4 backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d9c99c] text-[#294332]">
                      <TreePine size={25} />
                    </div>

                    <div>
                      <p className="font-serif text-lg font-semibold text-white">
                        A Place to Unwind
                      </p>
                      <p className="text-xs text-white/80">
                        Stay Close to Nature
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Nature Badge */}
                <motion.div
                  animate={{ y: [0, -9, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="absolute -right-3 top-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-[#fafbf7] bg-[#456b49] text-center text-white shadow-xl sm:-right-8 sm:h-32 sm:w-32"
                >
                  <Leaf size={25} className="mb-1 text-[#d9c99c]" />
                  <span className="text-xs font-bold sm:text-sm">
                    Nature
                  </span>
                  <span className="text-[10px] text-white/75">
                    Comfort
                  </span>
                </motion.div>

                {/* Bottom Decorative Element */}
                <div className="absolute -bottom-5 -left-3 -z-10 h-24 w-24 rounded-full bg-[#d9c99c]/40 blur-2xl sm:-left-8" />

              </motion.div>

              {/* CONTENT SIDE */}
              <motion.div
                initial={{ opacity: 0, x: 45 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="pt-5 lg:pt-0"
              >

                {/* Eyebrow */}
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-[2px] w-10 bg-[#78936a]" />
                  <p className="text-xs font-bold uppercase tracking-[4px] text-[#78936a]">
                    A Warm Welcome
                  </p>
                </div>

                {/* Heading */}
                <h2 className="font-serif text-4xl font-medium leading-[1.2] text-[#294332] sm:text-5xl lg:text-[62px]">
                  More Than Just
                  <br />
                  A Place to
                  <br />
                  <span className="italic text-[#78936a]">
                    Stay.
                  </span>
                </h2>

                {/* Description */}
                <p className="mt-7 text-base leading-8 text-[#7d887b]">
                  Welcome to Tree View Home Stay, your place to enjoy
                  comfort, hospitality and the beautiful surroundings
                  of Khajuraho.
                </p>

                <p className="mt-4 text-sm leading-8 text-[#7d887b] sm:text-base">
                  Whether you are visiting to explore the historic
                  temples or simply looking for a relaxing getaway,
                  we are here to assist you throughout your journey.
                </p>

                {/* Highlights */}
                <div className="mt-8 space-y-4">
                  {welcomeHighlights.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e7eee2]">
                        <CheckCircle2
                          size={17}
                          className="text-[#52764d]"
                        />
                      </div>

                      <span className="text-sm font-semibold text-[#526252]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">

                  <Link
                    to="/about"
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#456b49] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#456b49]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#294c32]"
                  >
                    Discover Our Story
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e7eee2]">
                      <MapPin size={20} className="text-[#52764d]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#294332]">
                        Find Us
                      </p>
                      <p className="text-xs text-[#829078]">
                        Khajuraho, Madhya Pradesh
                      </p>
                    </div>
                  </div>

                </div>

              </motion.div>

            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section className="bg-[#f0f3eb] py-20 lg:py-28">

          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <SectionHeading
              eyebrow="What We Offer"
              title="Everything You Need,"
              highlight="All in One Place."
              description="From comfortable rooms to local tours and travel assistance, discover the services available at Tree View Home Stay."
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <ServiceCard
                  key={service.number}
                  {...service}
                />
              ))}
            </div>

          </div>
        </section>

        {/* STAY EXPERIENCE SECTION */}
        <section className="bg-white py-20 lg:py-28">

          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <div className="grid items-center gap-12 lg:grid-cols-2">

              <div>
                <p className="mb-5 text-xs font-bold uppercase tracking-[4px] text-[#78936a]">
                  Your Stay Experience
                </p>

                <h2 className="font-serif text-4xl leading-tight text-[#294332] sm:text-5xl">
                  A Comfortable Stay
                  <span className="italic text-[#78936a]">
                    {' '}Awaits You.
                  </span>
                </h2>

                <p className="mt-6 leading-8 text-[#7d887b]">
                  Make your visit to Khajuraho more enjoyable with
                  accommodation and helpful travel services.
                  Contact us to learn about room availability,
                  facilities and booking options.
                </p>

                <div className="mt-9 space-y-5">
                  {[
                    'Comfortable accommodation',
                    'Local sightseeing assistance',
                    'Travel and transport support'
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e8f0e4]">
                        <Sparkles size={15} className="text-[#52764d]" />
                      </div>

                      <span className="text-sm font-medium text-[#526252]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/rooms"
                  className="mt-9 inline-flex items-center gap-3 border-b border-[#52764d] pb-2 font-bold text-[#52764d] transition-all hover:gap-5"
                >
                  Explore Accommodation
                  <ArrowUpRight size={18} />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-10">
                  <img
                    src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=85&w=700"
                    alt="Comfortable hotel bedroom"
                    className="h-64 w-full rounded-3xl object-cover"
                  />

                  <img
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=700"
                    alt="Beautiful interior"
                    className="h-44 w-full rounded-3xl object-cover"
                  />
                </div>

                <div className="space-y-4">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=700"
                    alt="Peaceful property interior"
                    className="h-44 w-full rounded-3xl object-cover"
                  />

                  <img
                    src="https://images.unsplash.com/photo-1613977257363-707ba9348227?q=85&w=700"
                    alt="Nature inspired accommodation"
                    className="h-64 w-full rounded-3xl object-cover"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="bg-[#294332] py-20 lg:py-28">

          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <SectionHeading
              eyebrow="The Tree View Experience"
              title="Why Choose"
              highlight="Us?"
              description="We want to make your Khajuraho visit comfortable, convenient and memorable."
              light
            />

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {reasons.map((reason, index) => {
                const Icon = reason.icon

                return (
                  <div
                    key={reason.title}
                    className="rounded-2xl border border-white/10 p-7 text-center transition-all duration-300 hover:-translate-y-2 hover:bg-white/5"
                  >
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                      <Icon size={28} className="text-[#d9c99c]" />
                    </div>

                    <p className="mb-3 text-xs tracking-widest text-[#d9c99c]">
                      0{index + 1}
                    </p>

                    <h3 className="mb-3 text-lg font-semibold text-white">
                      {reason.title}
                    </h3>

                    <p className="text-sm leading-7 text-white/60">
                      {reason.description}
                    </p>
                  </div>
                )
              })}
            </div>

          </div>
        </section>

        {/* KHAJURAHO SECTION */}
        <section className="bg-[#fafbf7] py-20 lg:py-28">

          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <SectionHeading
              eyebrow="Discover the Destination"
              title="Explore the Beauty of"
              highlight="Khajuraho."
              description="Experience the remarkable heritage, architecture and culture of Khajuraho."
            />

            <div className="grid gap-7 md:grid-cols-2">

              <div className="group relative h-[380px] overflow-hidden rounded-[30px]">
                <img
                  src="https://images.unsplash.com/photo-1606293926075-69a00dbfde81?q=85&w=1000"
                  alt="Khajuraho temple architecture"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-8 left-8 right-8">
                  <p className="mb-3 text-xs uppercase tracking-[3px] text-[#d9c99c]">
                    World Heritage
                  </p>

                  <h3 className="font-serif text-3xl text-white">
                    Khajuraho Temples
                  </h3>

                  <p className="mt-3 text-sm text-white/70">
                    Discover extraordinary temple architecture and history.
                  </p>
                </div>
              </div>

              <div className="group relative h-[380px] overflow-hidden rounded-[30px]">
                <img
                  src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=85&w=1000"
                  alt="Historic architecture and cultural sightseeing"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-8 left-8 right-8">
                  <p className="mb-3 text-xs uppercase tracking-[3px] text-[#d9c99c]">
                    Local Experiences
                  </p>

                  <h3 className="font-serif text-3xl text-white">
                    Local Sightseeing
                  </h3>

                  <p className="mt-3 text-sm text-white/70">
                    Explore the attractions and experiences around Khajuraho.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-10 text-center">
              <Link
                to="/attractions"
                className="inline-flex items-center gap-3 rounded-full bg-[#456b49] px-8 py-4 font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#294c32]"
              >
                Explore More Places
                <ArrowRight size={18} />
              </Link>
            </div>

          </div>
        </section>

        {/* BOOKING CTA */}
        <section className="bg-[#f0f3eb] px-5 py-20 lg:py-24">

          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[35px] bg-[#456b49] px-7 py-16 text-center lg:px-16">

            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/5" />
            <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-white/5" />

            <div className="relative z-10">
              <p className="mb-5 text-xs font-bold uppercase tracking-[4px] text-[#e1d3ae]">
                Your Journey Starts Here
              </p>

              <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
                Make Your Khajuraho
                <span className="italic text-[#e1d3ae]">
                  {' '}Stay Special.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl leading-7 text-white/75">
                Get in touch with us for room enquiries, local tours,
                transport and other travel assistance.
              </p>

              <Link
                to="/booking"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#d9c99c] px-9 py-4 font-bold text-[#294332] transition-all hover:-translate-y-1 hover:bg-white"
              >
                Enquire About Your Stay
                <ArrowRight size={19} />
              </Link>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}

export default Home
