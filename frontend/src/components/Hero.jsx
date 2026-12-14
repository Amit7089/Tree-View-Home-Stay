
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  MapPin,
  Sparkles,
  Leaf,
  TreePine,
  Heart
} from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative flex min-h-[720px] items-center overflow-hidden bg-[#1c3022] lg:min-h-[800px]">

      {/* Background Image */}
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=90&w=2200&auto=format&fit=crop')"
        }}
      />

      {/* Background Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#10271b]/95 via-[#183321]/75 to-[#10271b]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#10271b]/50 via-transparent to-black/10" />

      {/* Decorative Glow */}
      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#78936a]/10 blur-[100px]" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 lg:px-8 lg:py-32">

        <div className="max-w-3xl">

          {/* Welcome Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-medium tracking-wide text-white backdrop-blur-lg sm:text-sm"
          >
            <Sparkles size={16} className="text-[#d9c99c]" />
            <span>A Special Place to Relax & Reconnect</span>
          </motion.div>

          {/* Small Heading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-5 text-xs font-bold uppercase tracking-[4px] text-[#d9c99c] sm:text-sm sm:tracking-[6px]"
          >
            Welcome to Tree View Home Stay
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-5xl font-medium leading-[1.12] text-white sm:text-6xl md:text-7xl lg:text-[88px]"
          >
            Find Your
            <br />
            Peaceful Escape
            <br />
            <span className="italic text-[#d9c99c]">
              In Nature.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-7 max-w-xl text-sm leading-8 text-white/85 sm:text-base lg:text-lg"
          >
            Experience warm hospitality, peaceful surroundings and
            memorable moments at Tree View Home Stay, your relaxing
            getaway in the heritage destination of Khajuraho.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              to="/booking"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#d9c99c] px-8 py-4 text-sm font-bold text-[#294332] shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#e8d9ae] hover:shadow-2xl"
            >
              Book Your Stay
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/rooms"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/50 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
            >
              Explore Rooms
              <ArrowRight size={18} />
            </Link>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-12 flex items-center gap-2 text-sm text-white/80"
          >
            <MapPin size={18} className="text-[#d9c99c]" />
            <span>Khajuraho, Madhya Pradesh, India</span>
          </motion.div>

        </div>

        {/* Bottom Experience Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="mt-20 grid max-w-3xl grid-cols-1 gap-3 border-t border-white/20 pt-7 sm:grid-cols-3 sm:gap-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10">
              <Leaf size={19} className="text-[#d9c99c]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Nature</p>
              <p className="text-xs text-white/60">Peaceful Surroundings</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10">
              <TreePine size={19} className="text-[#d9c99c]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Comfort</p>
              <p className="text-xs text-white/60">Relax & Unwind</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10">
              <Heart size={19} className="text-[#d9c99c]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Hospitality</p>
              <p className="text-xs text-white/60">Warm Welcome</p>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Bottom Fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#fafbf7] to-transparent" />

    </section>
  )
}

export default Hero
