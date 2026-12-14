
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BedDouble,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Send,
  Star,
  Users,
  X,
  Wifi,
  Snowflake,
  Tv,
  Bath,
  Coffee,
  Car,
  Armchair,
  Bed,
  ShieldCheck,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { rooms } from '../data/rooms'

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

const facilityIconMap = {
  'Wi-Fi': Wifi,
  'Air Conditioning': Snowflake,
  'Attached Bathroom': Bath,
  'TV': Tv,
  'Tea & Coffee': Coffee,
  'Parking': Car,
  'Extra Bedding': BedDouble,
  'Bed': Bed,
  'Seating Area': Armchair,
  'Room Service': ShieldCheck,
}

export default function RoomDetails() {
  const { roomId } = useParams()

  const room = rooms.find((item) => item.id === roomId)

  const [photoIndex, setPhotoIndex] = useState(0)
  const [bookingOpen, setBookingOpen] = useState(false)

  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')

  const [reviewName, setReviewName] = useState('')
  const [reviewText, setReviewText] = useState('')
  const [rating, setRating] = useState(5)
  const [reviewMessage, setReviewMessage] = useState('')

  const [reviews, setReviews] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem(`room-reviews-${roomId}`) || '[]'
      )
    } catch {
      return []
    }
  })

  if (!room) {
    return (
      <>
        <Navbar />

        <div className="min-h-[65vh] flex flex-col items-center justify-center px-5 text-center">
          <h1 className="text-3xl font-bold text-[#294332]">
            Room Not Found
          </h1>

          <p className="mt-3 text-gray-500">
            This room is not available.
          </p>

          <Link
            to="/rooms"
            className="mt-6 rounded-full bg-[#294332] px-7 py-3 text-white"
          >
            Explore Rooms
          </Link>
        </div>

        <Footer />
      </>
    )
  }

  const photos = room.photos?.length ? room.photos : [room.cover]

  const price = Number(room.pricePerNight || 0)
  const nights = getNights(checkIn, checkOut)
  const totalAmount = nights * price

  const changePhoto = (direction) => {
    setPhotoIndex((current) =>
      (current + direction + photos.length) % photos.length
    )
  }

  const handleBooking = (e) => {
    e.preventDefault()

    if (!checkIn || !checkOut || nights < 1) {
      alert('Please select valid check-in and check-out dates.')
      return
    }

    const message = `Hello Tree View Home Stay!

I want to send a booking request.

Room Name: ${room.name}
Room ID: ${room.id}
Price Per Night: Rs. ${price}
Check-in: ${checkIn}
Check-out: ${checkOut}
Total Nights: ${nights}
Guests: ${guests}
Estimated Total Amount: Rs. ${totalAmount}

Please confirm room availability and final charges.

Thank you.`

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      '_blank'
    )
  }

  const handleReviewSubmit = (e) => {
    e.preventDefault()
    setReviewMessage('')

    if (!reviewName.trim() || !reviewText.trim()) {
      setReviewMessage('Please enter your name and review.')
      return
    }

    const newReview = {
      id: Date.now(),
      name: reviewName.trim(),
      rating,
      comment: reviewText.trim(),
      date: new Date().toLocaleDateString('en-IN'),
    }

    const updatedReviews = [newReview, ...reviews]

    setReviews(updatedReviews)

    localStorage.setItem(
      `room-reviews-${roomId}`,
      JSON.stringify(updatedReviews)
    )

    setReviewName('')
    setReviewText('')
    setRating(5)

    setReviewMessage('Thank you! Your review has been submitted.')
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fafbf7] pb-16">

        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-7">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-sm text-[#456b49] font-medium hover:text-[#294332]"
          >
            <ArrowLeft size={17} />
            Back to Rooms
          </Link>
        </div>

        {/* Room Heading */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-7">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[3px] text-[#78936a] font-semibold">
                Tree View Home Stay
              </p>

              <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#294332]">
                {room.name}
              </h1>

              <p className="mt-3 text-gray-500 max-w-2xl">
                {room.shortDescription}
              </p>

              <div className="flex items-center gap-2 mt-3 text-sm text-gray-500">
                <MapPin size={16} className="text-[#78936a]" />
                Khajuraho, Madhya Pradesh
              </div>
            </div>

            <span className="w-fit rounded-full bg-[#e9eee4] px-4 py-2 text-sm text-[#456b49] font-semibold">
              {room.tag}
            </span>
          </div>
        </section>

        {/* Gallery and Price Card */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
          <div className="grid lg:grid-cols-3 gap-6">

            {/* Photo Gallery */}
            <div className="lg:col-span-2 min-w-0">

              <div className="relative h-[280px] sm:h-[400px] lg:h-[450px] rounded-2xl overflow-hidden bg-[#e9eee4]">
                <img
                  src={photos[photoIndex]}
                  alt={`${room.name} photo ${photoIndex + 1}`}
                  className="w-full h-full object-cover transition duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />

                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => changePhoto(-1)}
                      aria-label="Previous photo"
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-[#294332] flex items-center justify-center shadow-lg hover:bg-white transition"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    <button
                      type="button"
                      onClick={() => changePhoto(1)}
                      aria-label="Next photo"
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-[#294332] flex items-center justify-center shadow-lg hover:bg-white transition"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </>
                )}

                <div className="absolute bottom-4 left-4 text-white text-sm font-medium">
                  {photoIndex + 1} / {photos.length} Photos
                </div>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 mt-3">
                {photos.map((photo, index) => (
                  <button
                    key={`${photo}-${index}`}
                    type="button"
                    onClick={() => setPhotoIndex(index)}
                    className={`h-20 sm:h-24 rounded-xl overflow-hidden border-2 transition ${
                      photoIndex === index
                        ? 'border-[#456b49]'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={photo}
                      alt={`Room thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Room Price and Facilities Card */}
            <div className="bg-white rounded-2xl border border-[#e5e9dd] shadow-sm p-5 sm:p-6 flex flex-col justify-between">

              <div>
                <span className="text-xs uppercase tracking-[2px] text-[#78936a] font-semibold">
                  Room Price
                </span>

                <div className="mt-3 flex items-end gap-2">
                  <h2 className="text-4xl font-bold text-[#294332]">
                    ₹{formatPrice(price)}
                  </h2>

                  <span className="text-gray-400 text-sm pb-1">
                    / night
                  </span>
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Final price will be confirmed by the property.
                </p>

                <div className="border-t border-gray-100 my-6" />

                {/* Facilities */}
                <div>
                  <h3 className="text-sm font-bold text-[#294332] mb-4">
                    Room Facilities
                  </h3>

                  {room.facilities?.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3">
                      {room.facilities.map((facility) => {
                        const Icon =
                          facilityIconMap[facility] || Check

                        return (
                          <div
                            key={facility}
                            className="flex items-center gap-2 rounded-xl bg-[#f5f7f1] border border-[#edf0e8] p-2.5"
                          >
                            <span className="w-9 h-9 shrink-0 rounded-lg bg-[#e5ecdf] flex items-center justify-center text-[#456b49]">
                              <Icon size={18} />
                            </span>

                            <span className="text-xs font-semibold text-gray-600">
                              {facility}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">
                      Please contact us for room facilities.
                    </p>
                  )}
                </div>

                <div className="border-t border-gray-100 my-6" />

                {/* Basic Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <BedDouble size={19} className="text-[#78936a]" />
                    {room.beds}
                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Users size={19} className="text-[#78936a]" />
                    {room.guests}
                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <MapPin size={19} className="text-[#78936a]" />
                    Khajuraho
                  </div>
                </div>
              </div>

              {/* Book Button */}
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="w-full rounded-xl bg-[#294332] py-4 text-white font-semibold flex items-center justify-center gap-2 hover:bg-[#456b49] transition shadow-lg shadow-[#294332]/15"
                >
                  <MessageCircle size={19} />
                  Book This Room
                </button>

                <p className="text-center text-xs text-gray-400 mt-3">
                  No payment required for this enquiry.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Room Information */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-14">
          <div className="grid lg:grid-cols-3 gap-10">

            <div className="lg:col-span-2 space-y-10">

              {/* Description */}
              <div>
                <h2 className="text-2xl font-bold text-[#294332]">
                  About This Room
                </h2>

                <p className="mt-4 text-gray-600 leading-8">
                  {room.description}
                </p>
              </div>

              {/* Highlights */}
              {room.highlights?.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#294332]">
                    Room Highlights
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-4 mt-5">
                    {room.highlights.map((item, index) => (
                      <div
                        key={index}
                        className="flex gap-3 items-center"
                      >
                        <span className="w-8 h-8 rounded-full bg-[#e9eee4] flex items-center justify-center text-[#456b49] shrink-0">
                          <Check size={17} />
                        </span>

                        <span className="text-sm text-gray-600">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reviews */}
              <div id="reviews" className="scroll-mt-24">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-bold text-[#294332]">
                      Guest Reviews
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Share your stay experience.
                    </p>
                  </div>

                  <span className="text-sm text-[#456b49] font-medium">
                    {reviews.length} Reviews
                  </span>
                </div>

                {/* Review Form */}
                <form
                  onSubmit={handleReviewSubmit}
                  className="mt-6 bg-white border border-[#e8ebdf] rounded-2xl p-5 sm:p-6"
                >
                  <h3 className="font-semibold text-[#294332]">
                    Write a Review
                  </h3>

                  <p className="text-sm text-gray-500 mt-2">
                    How was your experience?
                  </p>

                  <div className="flex gap-1 mt-3">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        aria-label={`Rate ${value} stars`}
                      >
                        <Star
                          size={25}
                          className={
                            value <= rating
                              ? 'fill-[#d9a441] text-[#d9a441]'
                              : 'text-gray-300'
                          }
                        />
                      </button>
                    ))}
                  </div>

                  <input
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="mt-5 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#78936a]"
                  />

                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    rows={4}
                    placeholder="Write your experience..."
                    required
                    className="mt-3 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none resize-none focus:border-[#78936a]"
                  />

                  {reviewMessage && (
                    <p className="mt-3 text-sm text-[#456b49]">
                      {reviewMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-4 rounded-full bg-[#294332] px-6 py-3 text-white flex items-center gap-2 hover:bg-[#456b49] transition"
                  >
                    Submit Review
                    <Send size={16} />
                  </button>
                </form>

                {/* Reviews List */}
                <div className="mt-6 space-y-4">
                  {reviews.length === 0 ? (
                    <div className="text-center bg-white border border-dashed border-[#cbd4c1] rounded-2xl p-8">
                      <Star
                        size={28}
                        className="mx-auto text-[#d9a441]"
                      />

                      <p className="mt-3 font-semibold text-[#294332]">
                        Be the first to review
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        Your feedback matters to us.
                      </p>
                    </div>
                  ) : (
                    reviews.map((review) => (
                      <div
                        key={review.id}
                        className="bg-white border border-[#e8ebdf] rounded-2xl p-5"
                      >
                        <div className="flex justify-between gap-3">
                          <div>
                            <h4 className="font-semibold text-[#294332]">
                              {review.name}
                            </h4>

                            <p className="text-xs text-gray-400 mt-1">
                              {review.date}
                            </p>
                          </div>

                          <div className="flex gap-0.5">
                            {Array.from({
                              length: review.rating,
                            }).map((_, index) => (
                              <Star
                                key={index}
                                size={14}
                                className="fill-[#d9a441] text-[#d9a441]"
                              />
                            ))}
                          </div>
                        </div>

                        <p className="mt-4 text-sm text-gray-600 leading-7">
                          {review.comment}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Booking Reminder */}
            <div className="h-fit bg-[#eaf0e5] rounded-2xl p-6">
              <h3 className="text-xl font-bold text-[#294332]">
                Plan Your Stay
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Enjoy a comfortable stay at Tree View Home Stay while
                exploring the beautiful city of Khajuraho.
              </p>

              <p className="mt-5 text-2xl font-bold text-[#294332]">
                ₹{formatPrice(price)}
                <span className="text-sm font-normal text-gray-500">
                  {' '}/ night
                </span>
              </p>

              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="mt-5 w-full rounded-xl bg-[#294332] text-white py-3 font-semibold hover:bg-[#456b49] transition"
              >
                Book This Room
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Booking Modal */}
      {bookingOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setBookingOpen(false)
            }
          }}
        >
          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl">

            <div className="bg-[#294332] text-white p-5 sm:p-6 flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-[2px] text-white/65">
                  Booking Request
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  Book Your Stay
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setBookingOpen(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20"
                aria-label="Close booking form"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleBooking} className="p-5 sm:p-6">

              {/* Preselected Room */}
              <div className="rounded-xl bg-[#f0f3eb] p-4 mb-5">
                <p className="text-xs text-gray-500">
                  Selected Room
                </p>

                <div className="flex items-center justify-between gap-3 mt-1">
                  <div>
                    <p className="font-bold text-[#294332]">
                      {room.name}
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Room ID: {room.id}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-[#294332]">
                      ₹{formatPrice(price)}
                    </p>

                    <p className="text-xs text-gray-500">
                      per night
                    </p>
                  </div>
                </div>
              </div>

              <label className="block text-sm font-semibold text-gray-700">
                Check-in Date
              </label>

              <div className="relative mt-2">
                <CalendarDays
                  size={18}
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
                  className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 outline-none focus:border-[#78936a]"
                />
              </div>

              <label className="block mt-5 text-sm font-semibold text-gray-700">
                Check-out Date
              </label>

              <div className="relative mt-2">
                <CalendarDays
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#78936a]"
                />

                <input
                  type="date"
                  min={checkIn || today}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                  className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 outline-none focus:border-[#78936a]"
                />
              </div>

              <label className="block mt-5 text-sm font-semibold text-gray-700">
                Number of Guests
              </label>

              <div className="relative mt-2">
                <Users
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#78936a]"
                />

                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 bg-white outline-none focus:border-[#78936a]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
                    <option key={number} value={number}>
                      {number} {number === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Amount Summary */}
              <div className="mt-6 rounded-xl border border-[#e5e9dd] p-4 space-y-3">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Price per night</span>
                  <span>₹{formatPrice(price)}</span>
                </div>

                <div className="flex justify-between text-sm text-gray-600">
                  <span>Total nights</span>
                  <span>{nights}</span>
                </div>

                <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between items-center">
                  <span className="font-semibold text-[#294332]">
                    Estimated Total
                  </span>

                  <span className="text-xl font-bold text-[#294332]">
                    ₹{formatPrice(totalAmount)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-xl bg-[#294332] py-4 text-white font-semibold flex items-center justify-center gap-2 hover:bg-[#456b49] transition"
              >
                <MessageCircle size={19} />
                Send Booking Request
              </button>

              <p className="text-xs text-center text-gray-400 mt-3 leading-5">
                This is an enquiry, not a confirmed reservation.
                The property will confirm availability and final charges.
              </p>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}
