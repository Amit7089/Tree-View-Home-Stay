
import {
  BedDouble,
  CarFront,
  Landmark,
  Utensils,
  Plane,
  Shirt,
} from 'lucide-react'

export const services = [
  {
    id: 'room-services',
    number: '01',
    icon: BedDouble,
    title: 'Room Services',
    subtitle: 'Comfort & Relaxation',
    description:
      'Enjoy a comfortable and relaxing stay with warm hospitality and convenient accommodation assistance.',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=85&w=1400',
    features: [
      'Comfortable accommodation',
      'Guest assistance',
      'Room enquiries',
      'Stay assistance',
    ],
    details: [
      'Explore available room options at Tree View Home Stay.',
      'Get assistance choosing a suitable room for your stay.',
      'Contact our team for room availability and booking enquiries.',
    ],
    buttonText: 'Explore Rooms',
    roomLink: '/rooms',
  },
  {
    id: 'transport-services',
    number: '02',
    icon: CarFront,
    title: 'Transport Services',
    subtitle: 'Travel with Ease',
    description:
      'Make your journey easier with local transport and travel assistance around Khajuraho.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=85&w=1400',
    features: [
      'Local transportation',
      'Pickup & drop assistance',
      'Sightseeing transport',
      'Travel assistance',
    ],
    details: [
      'Ask about local transportation options around Khajuraho.',
      'Enquire about pickup and drop arrangements.',
      'Get assistance planning transport for local sightseeing.',
    ],
  },
  {
    id: 'khajuraho-temple-tour',
    number: '03',
    icon: Landmark,
    title: 'Khajuraho Temple Tour',
    subtitle: 'History & Heritage',
    description:
      'Discover the remarkable architecture, cultural heritage and magnificent temples of Khajuraho.',
    image:
      'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?q=85&w=1400',
    features: [
      'Temple sightseeing',
      'Tour arrangement help',
      'Nearby attractions',
      'Local travel assistance',
    ],
    details: [
      'Explore the famous temples and heritage of Khajuraho.',
      'Get assistance planning your temple sightseeing.',
      'Ask about visiting nearby attractions during your stay.',
    ],
  },
  {
    id: 'food-soft-drinks',
    number: '04',
    icon: Utensils,
    title: 'Food & Soft Drinks',
    subtitle: 'Food & Refreshments',
    description:
      'Enjoy food and refreshing beverages during your stay at Tree View Home Stay.',
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?q=85&w=1400',
    features: [
      'Food service enquiries',
      'Soft drinks',
      'Meal arrangements',
      'Guest refreshments',
    ],
    details: [
      'Enquire about available food and refreshment options.',
      'Ask about meal arrangements during your stay.',
      'Contact the property for current menu and availability.',
    ],
  },
  {
    id: 'flight-train-tickets',
    number: '05',
    icon: Plane,
    title: 'Flight & Train Tickets',
    subtitle: 'Travel Assistance',
    description:
      'Get assistance with flight and railway ticket booking arrangements for your journey.',
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=85&w=1400',
    features: [
      'Flight ticket assistance',
      'Train ticket assistance',
      'Travel planning',
      'Booking guidance',
    ],
    details: [
      'Get assistance with flight ticket booking enquiries.',
      'Ask for help with railway ticket booking arrangements.',
      'Contact us for travel planning assistance.',
    ],
  },
  {
    id: 'laundry-services',
    number: '06',
    icon: Shirt,
    title: 'Laundry Services',
    subtitle: 'Extra Convenience',
    description:
      'Enjoy convenient laundry assistance during your visit and make your journey easier.',
    image:
      'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=85&w=1400',
    features: [
      'Clothes washing help',
      'Laundry enquiries',
      'Guest convenience',
      'Laundry assistance',
    ],
    details: [
      'Enquire about laundry assistance during your stay.',
      'Ask about availability and service arrangements.',
      'Get details directly from the home stay team.',
    ],
  },
]
