
import { Link } from 'react-router-dom'
import { TreePine, MapPin, Phone, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-[#1e3527] text-white pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

          <div>
            <div className="flex items-center gap-3 mb-5">
              <TreePine size={34} className="text-[#d9c99c]" />
              <div>
                <h2 className="font-bold tracking-wider text-xl">TREE VIEW</h2>
                <p className="text-[9px] tracking-[4px] text-[#c5b991]">HOME STAY</p>
              </div>
            </div>

            <p className="text-white/60 text-sm leading-7 max-w-xs">
              Experience comfort, nature and warm hospitality in the heart of Khajuraho.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-5">Quick Links</h3>
            <div className="flex flex-col gap-3 text-sm text-white/60">
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/rooms">Our Rooms</Link>
              <Link to="/services">Our Services</Link>
              <Link to="/gallery">Gallery</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-5">Our Services</h3>
            <div className="flex flex-col gap-3 text-sm text-white/60">
              <span>Room Services</span>
              <span>Transport Services</span>
              <span>Temple Tours</span>
              <span>Food & Beverages</span>
              <span>Travel Ticket Assistance</span>
              <span>Laundry Services</span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-5">Contact Us</h3>
            <div className="flex flex-col gap-4 text-sm text-white/60">
              <p className="flex gap-3 items-start">
                <MapPin size={18} className="text-[#d9c99c] shrink-0" />
                Khajuraho, Madhya Pradesh, India
              </p>
              <p className="flex gap-3 items-center">
                <Phone size={18} className="text-[#d9c99c] shrink-0" />
                Contact for booking
              </p>
              <p className="flex gap-3 items-center">
                <Mail size={18} className="text-[#d9c99c] shrink-0" />
                Email us for enquiries
              </p>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Tree View Home Stay. All rights reserved.</p>
          <p>Designed with care for a better stay.</p>
        </div>

      </div>

    </footer>
  )
}

export default Footer
