
import { Link } from 'react-router-dom'
import {
  MapPin,
  ArrowUpRight,
  Camera,
  Compass
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SectionHeading from '../components/SectionHeading'

const attractions = [
  {
    name: 'Khajuraho Temples',
    type: 'UNESCO World Heritage Site',
    description: 'Explore the magnificent temples known for their extraordinary architecture and historical significance.',
    image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?q=85&w=1000',
    location: 'Khajuraho, Madhya Pradesh'
  },
  {
    name: 'Raneh Falls',
    type: 'Natural Attraction',
    description: 'Discover the beautiful canyon landscape and scenic waterfall surroundings.',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?q=85&w=1000',
    location: 'Near Khajuraho, Madhya Pradesh'
  },
  {
    name: 'Panna National Park',
    type: 'Wildlife & Nature',
    description: 'Experience nature, wildlife and the beautiful landscape of the Panna region.',
    image: 'https://images.unsplash.com/photo-1511497584788-876760111969?q=85&w=1000',
    location: 'Panna, Madhya Pradesh'
  },
  {
    name: 'Western Group of Temples',
    type: 'Heritage & Architecture',
    description: 'Explore one of the most celebrated temple groups of the Khajuraho heritage complex.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=85&w=1000',
    location: 'Khajuraho, Madhya Pradesh'
  }
]

const Attractions = () => {
  return (
    <>
      <Navbar />

      <main>

        {/* HERO */}
        <section className="relative h-[380px] md:h-[480px] flex items-center justify-center">

          <img
            src="https://images.unsplash.com/photo-1606293926075-69a00dbfde81?q=85&w=1800"
            alt="Khajuraho heritage"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-[#172c20]/75" />

          <div className="relative text-center px-5">

            <Compass size={38} className="mx-auto text-[#d9c99c] mb-5" />

            <p className="text-[#d9c99c] uppercase tracking-[5px] text-xs mb-5">
              Discover & Explore
            </p>

            <h1 className="text-white text-5xl md:text-7xl font-serif">
              Explore <span className="italic text-[#d9c99c]">Khajuraho</span>
            </h1>

            <p className="text-white/75 mt-5">
              Discover history, nature and unforgettable experiences.
            </p>

          </div>

        </section>

        {/* INTRO */}
        <section className="py-20 bg-[#fafbf7]">

          <div className="max-w-7xl mx-auto px-5 lg:px-8">

            <SectionHeading
              eyebrow="Explore The Destination"
              title="Discover the Wonders of"
              highlight="Khajuraho."
              description="Make your visit special by exploring the heritage, natural beauty and attractions around Khajuraho."
            />

            <div className="grid md:grid-cols-2 gap-8">

              {attractions.map((place) => (
                <div
                  key={place.name}
                  className="group bg-white rounded-3xl overflow-hidden border border-[#e9ede4] hover:shadow-xl transition-all"
                >

                  <div className="relative h-72 overflow-hidden">

                    <img
                      src={place.image}
                      alt={place.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    <span className="absolute top-5 left-5 bg-white/95 px-4 py-2 rounded-full text-xs font-bold text-[#456b49]">
                      {place.type}
                    </span>

                  </div>

                  <div className="p-7">

                    <h2 className="text-2xl font-serif text-[#294332]">
                      {place.name}
                    </h2>

                    <p className="text-gray-500 text-sm leading-7 mt-4">
                      {place.description}
                    </p>

                    <div className="flex items-center gap-2 text-[#78936a] text-sm mt-5">
                      <MapPin size={17} />
                      {place.location}
                    </div>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + ', ' + place.location)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-[#52764d] font-semibold text-sm mt-7"
                    >
                      View on Google Maps
                      <ArrowUpRight size={17} />
                    </a>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* TOUR CTA */}
        <section className="py-20 bg-[#294332] text-center px-5">

          <Camera size={36} className="mx-auto text-[#d9c99c]" />

          <h2 className="text-white text-4xl md:text-5xl font-serif mt-6">
            Explore Khajuraho With Us
          </h2>

          <p className="text-white/65 mt-5 max-w-xl mx-auto leading-7">
            Contact us for local sightseeing and transport assistance
            during your stay.
          </p>

          <Link
            to="/booking"
            className="inline-flex items-center gap-3 bg-[#d9c99c] text-[#294332] px-8 py-4 rounded-full mt-9 font-bold"
          >
            Enquire About Local Tours
            <ArrowUpRight size={18} />
          </Link>

        </section>

      </main>

      <Footer />
    </>
  )
}

export default Attractions
