
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  BedDouble,
  Bath,
  Users,
  Wifi,
  Snowflake,
  Tv,
  Coffee,
  Car,
  Check,
  CalendarCheck,
} from 'lucide-react'

const facilityIcons = {
  'Wi-Fi': Wifi,
  'Air Conditioning': Snowflake,
  'Attached Bathroom': Bath,
  'TV': Tv,
  'Tea & Coffee': Coffee,
  'Parking': Car,
  'Bed': BedDouble,
}

const formatPrice = (price) =>
  Number(price || 0).toLocaleString('en-IN')

const RoomCard = ({ room }) => {
  const facilities = room.facilities?.slice(0, 3) || []

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-[#e9ede4] hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">

      {/* Room Image */}
      <div className="relative overflow-hidden h-64">

        <img
          src={room.cover || room.image}
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        <span className="absolute top-5 left-5 bg-white/95 text-[#456b49] px-4 py-2 rounded-full text-xs font-bold shadow-sm">
          {room.tag}
        </span>

        <span className="absolute bottom-5 right-5 bg-[#294332] text-white px-4 py-2 rounded-full text-xs font-semibold">
          ₹{formatPrice(room.pricePerNight)} / Night
        </span>

      </div>

      {/* Room Information */}
      <div className="p-6 sm:p-7">

        <div className="flex items-start justify-between gap-3">

          <div>
            <h3 className="text-2xl font-serif text-[#294332]">
              {room.name}
            </h3>

            <p className="text-sm text-gray-500 leading-7 mt-2 line-clamp-2">
              {room.shortDescription || room.description}
            </p>
          </div>

          <div className="shrink-0 w-10 h-10 rounded-full bg-[#eef2e9] flex items-center justify-center text-[#456b49]">
            <BedDouble size={20} />
          </div>

        </div>

        {/* Room Basic Details */}
        <div className="flex flex-wrap gap-x-5 gap-y-3 mt-5 text-xs text-gray-500">

          <span className="flex items-center gap-2">
            <BedDouble size={16} className="text-[#78936a]" />
            {room.beds}
          </span>

          <span className="flex items-center gap-2">
            <Users size={16} className="text-[#78936a]" />
            {room.guests}
          </span>

        </div>

        {/* Facilities */}
        <div className="mt-5 pt-5 border-t border-[#edf0e8]">

          <p className="text-xs font-bold uppercase tracking-wider text-[#294332] mb-3">
            Room Facilities
          </p>

          {facilities.length > 0 ? (
            <div className="flex flex-wrap gap-2">

              {facilities.map((facility) => {
                const Icon = facilityIcons[facility] || Check

                return (
                  <span
                    key={facility}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#f2f5ee] px-3 py-2 text-[11px] font-medium text-[#456b49]"
                  >
                    <Icon size={14} />
                    {facility}
                  </span>
                )
              })}

            </div>
          ) : (
            <p className="text-xs text-gray-400">
              Contact us for available facilities.
            </p>
          )}

        </div>

        {/* Price */}
        <div className="flex items-center justify-between mt-6 pt-5 border-t border-[#edf0e8]">

          <div>
            <p className="text-xs text-gray-400">
              Starting from
            </p>

            <p className="text-2xl font-bold text-[#294332] mt-1">
              ₹{formatPrice(room.pricePerNight)}
              <span className="text-xs font-normal text-gray-400">
                {' '}/ night
              </span>
            </p>
          </div>

          <span className="text-xs text-[#78936a] font-medium">
            Per room
          </span>

        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-6">

          <Link
            to={`/booking?room=${room.id}`}
            className="flex items-center justify-center gap-2 bg-[#294332] hover:bg-[#456b49] text-white rounded-xl px-3 py-3.5 font-semibold text-sm transition-all"
          >
            <CalendarCheck size={17} />
            Book Now
          </Link>

          <Link
            to={`/rooms/${room.id}`}
            className="flex items-center justify-center gap-2 bg-[#eef2e9] hover:bg-[#dfe8d8] text-[#456b49] rounded-xl px-3 py-3.5 font-semibold text-sm transition-all"
          >
            View Details
            <ArrowUpRight size={17} />
          </Link>

        </div>

      </div>
    </div>
  )
}

export default RoomCard
