
import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Rooms from './pages/Rooms'
import RoomDetails from './pages/RoomDetails'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import Attractions from './pages/Attractions'
import Booking from './pages/Booking'
import Contact from './pages/Contact'
import ServiceDetails from './pages/ServiceDetails'

import WhatsAppButton from './components/WhatsAppButton'
import NotFound from './pages/NotFound'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/rooms/:roomId" element={<RoomDetails />} />
        <Route path="/services" element={<Services />} />
<Route path="/services/:serviceId" element={<ServiceDetails />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/attractions" element={<Attractions />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <WhatsAppButton />
    </>
  )
}

export default App
