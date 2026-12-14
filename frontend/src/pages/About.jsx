
import { Link } from 'react-router-dom'
import {
  Leaf,
  Heart,
  MapPin,
  Sparkles,
  ArrowRight,
  TreePine,
  ShieldCheck
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SectionHeading from '../components/SectionHeading'

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Warm Hospitality',
      description: 'We believe every guest deserves a welcoming and comfortable experience.'
    },
    {
      icon: Leaf,
      title: 'Peaceful Environment',
      description: 'Enjoy a relaxing atmosphere during your visit to beautiful Khajuraho.'
    },
    {
      icon: ShieldCheck,
      title: 'Guest Assistance',
      description: 'We help our guests with travel, transport and local sightseeing arrangements.'
    }
  ]

  return (
    <>
      <Navbar />

      <main>

        {/* PAGE HERO */}
        <section className="relative h-[380px] md:h-[480px] flex items-center justify-center overflow-hidden">

          <img
            src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=85&w=1800"
            alt="Tree View Home Stay surroundings"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-[#172c20]/70" />

          <div className="relative text-center px-5">
            <p className="text-[#d9c99c] text-xs tracking-[5px] uppercase mb-5">
              Discover Our Story
            </p>

            <h1 className="text-white text-5xl md:text-7xl font-serif">
              About <span className="italic text-[#d9c99c]">Us</span>
            </h1>

            <p className="text-white/75 mt-5 text-sm md:text-base">
              A welcoming place to stay in Khajuraho.
            </p>
          </div>

        </section>

        {/* STORY */}
        <section className="py-20 lg:py-28 bg-[#fafbf7]">

          <div className="max-w-7xl mx-auto px-5 lg:px-8">

            <div className="grid lg:grid-cols-2 gap-14 items-center">

              <div className="relative">

                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1000"
                  alt="Beautiful homestay interior"
                  className="w-full h-[430px] lg:h-[570px] object-cover rounded-[35px]"
                />

                <div className="absolute -bottom-6 -right-2 sm:right-5 bg-white rounded-2xl shadow-xl p-6 max-w-[230px]">
                  <TreePine size={35} className="text-[#52764d] mb-3" />
                  <h3 className="font-serif text-xl text-[#294332]">
                    Feel at Home
                  </h3>
                  <p className="text-xs text-gray-500 mt-2 leading-6">
                    Comfort, care and hospitality throughout your stay.
                  </p>
                </div>

              </div>

              <div className="pt-5">

                <p className="text-xs font-bold tracking-[4px] uppercase text-[#78936a] mb-5">
                  Who We Are
                </p>

                <h2 className="text-4xl lg:text-5xl font-serif text-[#294332] leading-tight">
                  Welcome to
                  <span className="italic text-[#78936a]"> Tree View</span>
                  Home Stay
                </h2>

                <p className="text-[#788276] leading-8 mt-7">
                  Tree View Home Stay welcomes travellers who want
                  to experience the beauty, culture and heritage
                  of Khajuraho.
                </p>

                <p className="text-[#788276] leading-8 mt-4">
                  Our goal is to make your visit convenient and
                  enjoyable by providing accommodation and helpful
                  travel services under one roof.
                </p>

                <p className="text-[#788276] leading-8 mt-4">
                  Whether you are visiting for sightseeing,
                  relaxation or a memorable holiday, we look
                  forward to welcoming you.
                </p>

                <Link
                  to="/booking"
                  className="inline-flex items-center gap-3 bg-[#456b49] hover:bg-[#294c32] text-white px-8 py-4 rounded-full mt-9 font-semibold transition-all"
                >
                  Plan Your Stay
                  <ArrowRight size={18} />
                </Link>

              </div>

            </div>

          </div>

        </section>

        {/* VALUES */}
        <section className="py-20 bg-[#f0f3eb]">

          <div className="max-w-7xl mx-auto px-5 lg:px-8">

            <SectionHeading
              eyebrow="What Makes Us Special"
              title="Our Values &"
              highlight="Hospitality"
              description="We focus on creating a pleasant experience for every traveller visiting Khajuraho."
            />

            <div className="grid md:grid-cols-3 gap-7">

              {values.map((value) => {
                const Icon = value.icon

                return (
                  <div
                    key={value.title}
                    className="bg-white rounded-3xl p-9 text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-[#eaf0e5] mx-auto flex items-center justify-center">
                      <Icon size={29} className="text-[#52764d]" />
                    </div>

                    <h3 className="text-xl font-semibold text-[#294332] mt-7">
                      {value.title}
                    </h3>

                    <p className="text-sm text-gray-500 leading-7 mt-4">
                      {value.description}
                    </p>
                  </div>
                )
              })}

            </div>

          </div>

        </section>

        {/* LOCATION */}
        <section className="py-20 lg:py-24 bg-white">

          <div className="max-w-6xl mx-auto px-5 text-center">

            <MapPin size={38} className="mx-auto text-[#78936a]" />

            <p className="text-xs uppercase tracking-[4px] text-[#78936a] mt-5">
              Our Destination
            </p>

            <h2 className="text-4xl md:text-5xl font-serif text-[#294332] mt-4">
              Experience Beautiful Khajuraho
            </h2>

            <p className="text-gray-500 leading-8 max-w-2xl mx-auto mt-6">
              Explore the magnificent temples, cultural heritage
              and memorable attractions of Khajuraho, Madhya Pradesh.
            </p>

            <Link
              to="/attractions"
              className="inline-flex items-center gap-2 text-[#52764d] font-semibold mt-8"
            >
              Explore Local Attractions
              <ArrowRight size={18} />
            </Link>

          </div>

        </section>

      </main>

      <Footer />
    </>
  )
}

export default About
