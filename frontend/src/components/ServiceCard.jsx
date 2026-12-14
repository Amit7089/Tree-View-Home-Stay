
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'

const ServiceCard = ({ icon: Icon, title, description, number }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={{ y: -10 }}
      className="group relative h-full overflow-hidden rounded-[28px] border border-[#e5e9df] bg-white p-6 shadow-[0_8px_30px_rgba(35,55,35,0.05)] transition-shadow duration-500 hover:shadow-[0_22px_55px_rgba(35,55,35,0.13)] sm:p-7"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#f0f3eb] transition-transform duration-700 group-hover:scale-[2.2]" />

      <div className="relative z-10">
        <div className="mb-7 flex items-center justify-between">
          <motion.div
            whileHover={{ rotate: -8, scale: 1.12 }}
            transition={{ type: 'spring', stiffness: 250 }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#294332] text-white shadow-lg shadow-[#294332]/20"
          >
            {Icon && <Icon size={29} strokeWidth={1.7} />}
          </motion.div>

          <span className="text-sm font-semibold tracking-[0.2em] text-[#a4ad9c]">
            {number || '01'}
          </span>
        </div>

        <div className="mb-3 flex items-center gap-2">
          <Sparkles size={14} className="text-[#a88d55]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#849276]">
            Our Hospitality
          </span>
        </div>

        <h3 className="mb-3 text-xl font-semibold tracking-tight text-[#294332] transition-colors duration-300 group-hover:text-[#78936a] sm:text-2xl">
          {title}
        </h3>

        <p className="min-h-[72px] text-sm leading-7 text-[#777f73] sm:text-[15px]">
          {description}
        </p>

        <div className="mt-7 border-t border-[#edf0e9] pt-5">
          <Link
            to="/services"
            className="inline-flex items-center gap-3 text-sm font-bold text-[#294332] transition-all duration-300 hover:gap-5"
          >
            Explore Services
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f0f3eb] transition-all duration-300 group-hover:bg-[#294332] group-hover:text-white">
              <ArrowUpRight size={17} />
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

export default ServiceCard
