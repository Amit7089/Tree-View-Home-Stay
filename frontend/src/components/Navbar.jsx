
import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Menu,
  X,
  TreePine,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Explore', path: '/attractions' },
    { name: 'Contact', path: '/contact' }
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#e8ebdf] bg-[#fafbf7]/95 backdrop-blur-xl">

      {/* Main Navbar */}
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        <div className="flex h-20 items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7eee2] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#dce8d6]">
              <TreePine
                size={28}
                strokeWidth={1.8}
                className="text-[#456b49]"
              />
            </div>

            <div className="leading-none">
              <h1 className="text-xl font-extrabold tracking-[2px] text-[#294332] sm:text-2xl">
                TREE VIEW
              </h1>
              <p className="mt-2 text-[9px] font-bold tracking-[4px] text-[#829078]">
                HOME STAY
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 xl:flex 2xl:gap-8">
            {links.map((link) => {
              const isActive = location.pathname === link.path

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `group relative py-2 text-[13px] font-semibold transition-colors duration-300 ${
                      isActive
                        ? 'text-[#52764d]'
                        : 'text-[#485448] hover:text-[#52764d]'
                    }`
                  }
                >
                  {link.name}

                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-[#52764d] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </NavLink>
              )
            })}
          </nav>

          {/* Desktop Booking Button */}
          <Link
            to="/booking"
            className="hidden items-center gap-3 rounded-full bg-[#456b49] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#456b49]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#294c32] hover:shadow-xl xl:flex"
          >
            Book Your Stay
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
              <ArrowUpRight size={16} />
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e7eee2] text-[#456b49] transition-all duration-300 hover:bg-[#dce8d6] xl:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-[#e8ebdf] bg-[#fafbf7] xl:hidden"
          >
            <div className="mx-auto max-h-[75vh] max-w-7xl overflow-y-auto px-5 py-6">

              <nav className="flex flex-col gap-1">
                {links.map((link, index) => {
                  const isActive = location.pathname === link.path

                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                    >
                      <NavLink
                        to={link.path}
                        onClick={closeMenu}
                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-200 ${
                          isActive
                            ? 'bg-[#e7eee2] text-[#456b49]'
                            : 'text-[#485448] hover:bg-[#f0f3eb] hover:text-[#456b49]'
                        }`}
                      >
                        {link.name}

                        <ChevronRight
                          size={17}
                          className={isActive ? 'text-[#456b49]' : 'text-[#a0aa99]'}
                        />
                      </NavLink>
                    </motion.div>
                  )
                })}

                {/* Mobile Booking Button */}
                <Link
                  to="/booking"
                  onClick={closeMenu}
                  className="mt-4 flex items-center justify-between rounded-xl bg-[#456b49] px-5 py-4 font-semibold text-white shadow-lg shadow-[#456b49]/15 transition-all duration-300 hover:bg-[#294c32]"
                >
                  <span>Book Your Stay</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </nav>

              {/* Mobile Footer Text */}
              <div className="mt-6 border-t border-[#e8ebdf] pt-5 text-center">
                <p className="text-xs font-medium tracking-wide text-[#829078]">
                  Stay Close to Nature. Experience Khajuraho.
                </p>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  )
}

export default Navbar
