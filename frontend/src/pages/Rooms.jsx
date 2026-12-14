
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Users,
  BedDouble,
  Camera,
  Sparkles,
  Wifi,
  Snowflake,
  Tv,
  Bath,
  Coffee,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  MessageCircle,
  X
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SectionHeading from '../components/SectionHeading'
import { rooms } from '../data/rooms'

// Replace with the actual admin WhatsApp number.
const WHATSAPP_NUMBER = '91YOURNUMBER'

const today = new Date().toISOString().split('T')[0]

const formatPrice = (amount) =>
  Number(amount || 0).toLocaleString('en-IN')

const getNights = (start, end) => {
  if (!start || !end || end <= start) return 0

  const first = new Date(`${start}T00:00:00`)
  const last = new Date(`${end}T00:00:00`)

  return Math.round((last - first) / 86400000)
}

const facilityIcons = {
  'Wi-Fi': Wifi,
  'Air Conditioning': Snowflake,
  'Attached Bathroom': Bath,
  TV: Tv,
  'Tea & Coffee': Coffee,
  Parking: Car,
  'Extra Bedding': BedDouble,
  Bed: BedDouble
}

// Individual room photo gallery
const RoomGallery = ({ room }) => {
  const photos = room.photos?.length ? room.photos : [room.cover]
  const [photoIndex, setPhotoIndex] = useState(0)

  const changePhoto = (direction) => {
    setPhotoIndex((current) =>
      (current + direction + photos.length) % photos.length
    )
  }

  return (
    <div className="group relative h-[220px] overflow-hidden bg-[#edf0e9] sm:h-[235px]">
      <img
        src={photos[photoIndex]}
        alt={`${room.name} photo ${photoIndex + 1}`}
        loading="lazy"
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

      <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/30 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
        {room.tag}
      </span>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => changePhoto(-1)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#294332] shadow transition hover:bg-[#d9c99c]"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={() => changePhoto(1)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#294332] shadow transition hover:bg-[#d9c99c]"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-medium text-white">
        <Camera size={15} />
        {photoIndex + 1} / {photos.length} Photos
      </div>

      {photos.length > 1 && (
        <div className="absolute bottom-4 right-4 flex gap-1.5">
          {photos.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setPhotoIndex(index)}
              aria-label={`Show photo ${index + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                photoIndex === index
                  ? 'w-5 bg-white'
                  : 'w-1.5 bg-white/60'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

// Room card
const RoomCard = ({ room, index, onBook }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -5 }}
      className="overflow-hidden rounded-2xl border border-[#e7ebdf] bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <RoomGallery room={room} />

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl text-[#294332]">
              {room.name}
            </h2>
            <p className="mt-1 text-xs text-[#858b7e]">
              Tree View Home Stay
            </p>
          </div>

          <div className="shrink-0 text-right">
            <p className="font-serif text-xl font-bold text-[#294332]">
              ₹{formatPrice(room.pricePerNight)}
            </p>
            <p className="text-[10px] text-[#858b7e]">Per night</p>
          </div>
        </div>

        <p className="mt-3 min-h-[48px] text-sm leading-6 text-[#788073]">
          {room.shortDescription || room.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-y border-[#edf0e9] py-3">
          <span className="flex items-center gap-2 text-xs text-[#687364]">
            <Users size={15} className="text-[#78936a]" />
            {room.guests}
          </span>

          <span className="flex items-center gap-2 text-xs text-[#687364]">
            <BedDouble size={15} className="text-[#78936a]" />
            {room.beds}
          </span>
        </div>

        {/* FACILITIES */}
        <div className="mt-4">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#899181]">
            Room Facilities
          </p>

          <div className="flex min-h-[54px] flex-wrap content-start gap-2">
            {(room.facilities || []).slice(0, 4).map((facility) => {
              const Icon = facilityIcons[facility] || Check

              return (
                <span
                  key={facility}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f3f5ef] px-2.5 py-1.5 text-[10px] font-medium text-[#687364]"
                >
                  <Icon size={12} className="text-[#78936a]" />
                  {facility}
                </span>
              )
            })}
          </div>
        </div>

        {/* BUTTONS */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onBook(room)}
            className="flex items-center justify-center gap-2 rounded-full bg-[#294332] px-3 py-3 text-xs font-bold text-white transition hover:bg-[#456b49] sm:text-sm"
          >
            Book Now
            <ArrowRight size={15} />
          </button>

          <Link
            to={`/rooms/${room.id}`}
            className="flex items-center justify-center gap-2 rounded-full border border-[#dce3d6] px-3 py-3 text-xs font-bold text-[#294332] transition hover:bg-[#f0f3eb] sm:text-sm"
          >
            View Details
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

const Rooms = () => {
  const [selectedRoom, setSelectedRoom] = useState(null)

  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [specialRequest, setSpecialRequest] = useState('')

  const [formError, setFormError] = useState('')

  const nights = getNights(checkIn, checkOut)
  const price = Number(selectedRoom?.pricePerNight || 0)
  const totalAmount = nights * price

  const openBooking = (room) => {
    setSelectedRoom(room)
    setCustomerName('')
    setPhone('')
    setCheckIn('')
    setCheckOut('')
    setGuests('2')
    setSpecialRequest('')
    setFormError('')
  }

  const closeBooking = () => {
    setSelectedRoom(null)
    setFormError('')
  }

  const handleBooking = (e) => {
    e.preventDefault()
    setFormError('')

    if (!selectedRoom) return

    if (!customerName.trim()) {
      setFormError('Please enter your full name.')
      return
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setFormError('Please enter a valid 10-digit mobile number.')
      return
    }

    if (!checkIn || !checkOut || nights < 1) {
      setFormError('Please select valid check-in and check-out dates.')
      return
    }

    const facilities = (selectedRoom.facilities || []).join(', ')

    const message = `Hello Tree View Home Stay!

I want to send a booking request.

CUSTOMER DETAILS
Name: ${customerName.trim()}
Mobile: ${phone}

ROOM DETAILS
Room Name: ${selectedRoom.name}
Room ID: ${selectedRoom.id}
Room Tag: ${selectedRoom.tag}
Price Per Night: Rs. ${price}
Facilities: ${facilities || 'Please confirm'}

BOOKING DETAILS
Check-in: ${checkIn}
Check-out: ${checkOut}
Total Nights: ${nights}
Guests: ${guests}
Estimated Total: Rs. ${totalAmount}

Special Request: ${specialRequest.trim() || 'None'}

Please confirm room availability and final charges.

Thank you.`

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#fafbf7]">

        {/* HERO */}
        <section className="relative flex min-h-[460px] items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=85&w=1900"
            alt="Home stay accommodation"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[#172c20]/65" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 max-w-3xl px-5 py-24 text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-xs uppercase tracking-[0.2em] text-white backdrop-blur">
              <Sparkles size={15} className="text-[#d9c99c]" />
              Your Accommodation
            </span>

            <h1 className="mt-7 font-serif text-5xl leading-tight text-white sm:text-6xl md:text-7xl">
              Discover Your
              <span className="block italic text-[#d9c99c]">
                Perfect Stay.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Explore our comfortable rooms and find the perfect
              space for your Khajuraho journey.
            </p>

            <a
              href="#room-list"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#d9c99c] px-8 py-4 text-sm font-bold text-[#294332] transition hover:bg-white"
            >
              Explore Rooms
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </section>

        {/* ROOMS */}
        <section
          id="room-list"
          className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Explore Our Rooms"
              title="Comfort for Every"
              highlight="Kind of Journey."
              description="Choose your room, explore its photos and facilities, and send your booking request."
            />

            <div className="mt-12 flex items-center justify-between border-b border-[#e7ebdf] pb-5">
              <h2 className="font-serif text-2xl text-[#294332]">
                Our Rooms
              </h2>
              <span className="text-xs text-[#788073]">
                {rooms.length} Categories
              </span>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {rooms.map((room, index) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  index={index}
                  onBook={openBooking}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* BOOKING MODAL */}
      {selectedRoom && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeBooking()
          }}
        >
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">

            {/* MODAL HEADER */}
            <div className="flex items-start justify-between bg-[#294332] p-5 text-white sm:p-6">
              <div>
                <p className="text-xs uppercase tracking-[2px] text-white/65">
                  Booking Request
                </p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl">
                  Book Your Stay
                </h2>
              </div>

              <button
                type="button"
                onClick={closeBooking}
                aria-label="Close booking form"
                className="rounded-full bg-white/10 p-2 transition hover:bg-white/20"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleBooking} className="space-y-4 p-5 sm:p-6">

              {/* SELECTED ROOM */}
              <div className="rounded-xl border border-[#e5e9dd] bg-[#f5f7f1] p-4">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedRoom.cover}
                    alt={selectedRoom.name}
                    className="h-16 w-20 rounded-lg object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-wider text-[#78936a]">
                      Selected Room
                    </p>
                    <h3 className="mt-1 font-bold text-[#294332]">
                      {selectedRoom.name}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Room ID: {selectedRoom.id}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-serif text-xl font-bold text-[#294332]">
                      ₹{formatPrice(price)}
                    </p>
                    <p className="text-[10px] text-gray-500">
                      Per night
                    </p>
                  </div>
                </div>
              </div>

              {/* CUSTOMER NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#78936a]"
                />
              </div>

              {/* PHONE */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                  }
                  placeholder="10-digit mobile number"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#78936a]"
                />
              </div>

              {/* DATES */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Check-in
                  </label>
                  <div className="relative">
                    <CalendarDays
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#78936a]"
                    />
                    <input
                      type="date"
                      min={today}
                      value={checkIn}
                      onChange={(e) => {
                        setCheckIn(e.target.value)
                        if (checkOut && e.target.value >= checkOut) {
                          setCheckOut('')
                        }
                      }}
                      required
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-2 text-sm outline-none focus:border-[#78936a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Check-out
                  </label>
                  <div className="relative">
                    <CalendarDays
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#78936a]"
                    />
                    <input
                      type="date"
                      min={checkIn || today}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      required
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-2 text-sm outline-none focus:border-[#78936a]"
                    />
                  </div>
                </div>
              </div>

              {/* GUESTS */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Number of Guests
                </label>
                <div className="relative">
                  <Users
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#78936a]"
                  />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-[#78936a]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
                      <option key={number} value={number}>
                        {number} {number === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* SPECIAL REQUEST */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Special Request (Optional)
                </label>
                <textarea
                  rows={2}
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  placeholder="Any special requirements?"
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#78936a]"
                />
              </div>

              {/* PRICE SUMMARY */}
              <div className="space-y-3 rounded-xl border border-[#e5e9dd] p-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Price per night</span>
                  <span>₹{formatPrice(price)}</span>
                </div>

                <div className="flex justify-between text-sm text-gray-600">
                  <span>Total nights</span>
                  <span>{nights}</span>
                </div>

                <div className="flex items-center justify-between border-t border-dashed border-gray-200 pt-3">
                  <span className="font-semibold text-[#294332]">
                    Estimated Total
                  </span>
                  <span className="font-serif text-xl font-bold text-[#294332]">
                    ₹{formatPrice(totalAmount)}
                  </span>
                </div>
              </div>

              {formError && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#294332] py-4 font-semibold text-white transition hover:bg-[#456b49]"
              >
                <MessageCircle size={19} />
                Send Booking Request
              </button>

              <p className="text-center text-xs leading-5 text-gray-400">
                This is a booking enquiry, not a confirmed reservation.
                Availability and final charges will be confirmed by the property.
              </p>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default Rooms
