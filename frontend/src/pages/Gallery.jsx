
import { useState } from 'react'
import { X, Camera, ArrowUpRight } from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SectionHeading from '../components/SectionHeading'

const galleryImages = [
  {
    id: 1,
    category: 'Rooms',
    title: 'Comfortable Bedroom',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=85&w=1000'
  },
  {
    id: 2,
    category: 'Nature',
    title: 'Beautiful Green Surroundings',
    image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=85&w=1000'
  },
  {
    id: 3,
    category: 'Rooms',
    title: 'Elegant Room Interior',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=85&w=1000'
  },
  {
    id: 4,
    category: 'Khajuraho',
    title: 'Temple Architecture',
    image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?q=85&w=1000'
  },
  {
    id: 5,
    category: 'Nature',
    title: 'Peaceful Nature',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=85&w=1000'
  },
  {
    id: 6,
    category: 'Rooms',
    title: 'Modern Interior',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1000'
  },
  {
    id: 7,
    category: 'Khajuraho',
    title: 'Heritage Architecture',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=85&w=1000'
  },
  {
    id: 8,
    category: 'Nature',
    title: 'Beautiful Landscape',
    image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?q=85&w=1000'
  }
]

const categories = ['All', 'Rooms', 'Nature', 'Khajuraho']

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(
        (image) => image.category === activeCategory
      )

  return (
    <>
      <Navbar />

      <main>

        {/* HERO */}
        <section className="relative h-[380px] md:h-[480px] flex items-center justify-center">

          <img
            src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=85&w=1800"
            alt="Tree View Home Stay gallery"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-[#172c20]/75" />

          <div className="relative text-center px-5">

            <Camera size={35} className="text-[#d9c99c] mx-auto mb-5" />

            <p className="text-[#d9c99c] text-xs tracking-[5px] uppercase mb-5">
              Moments & Memories
            </p>

            <h1 className="text-white text-5xl md:text-7xl font-serif">
              Our <span className="italic text-[#d9c99c]">Gallery</span>
            </h1>

            <p className="text-white/75 mt-5">
              Explore the beauty of stays, nature and Khajuraho.
            </p>

          </div>

        </section>

        {/* GALLERY */}
        <section className="py-20 lg:py-28 bg-[#fafbf7]">

          <div className="max-w-7xl mx-auto px-5 lg:px-8">

            <SectionHeading
              eyebrow="A Visual Journey"
              title="Explore Our"
              highlight="Moments."
              description="Take a look at the experiences and surroundings that make a journey memorable."
            />

            {/* FILTERS */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">

              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                    activeCategory === category
                      ? 'bg-[#456b49] text-white shadow-lg'
                      : 'bg-white text-[#526252] hover:bg-[#e8eee3]'
                  }`}
                >
                  {category}
                </button>
              ))}

            </div>

            {/* IMAGE GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {filteredImages.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedImage(item)}
                  className="group relative text-left h-[300px] sm:h-[340px] overflow-hidden rounded-3xl"
                >

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90" />

                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">

                    <div>
                      <span className="text-[#d9c99c] text-xs uppercase tracking-widest">
                        {item.category}
                      </span>

                      <h3 className="text-white text-xl font-serif mt-2">
                        {item.title}
                      </h3>
                    </div>

                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#456b49]">
                      <ArrowUpRight size={20} />
                    </div>

                  </div>

                </button>
              ))}

            </div>

          </div>

        </section>

      </main>

      {/* IMAGE LIGHTBOX */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-5"
          onClick={() => setSelectedImage(null)}
        >

          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white bg-white/10 p-3 rounded-full"
            aria-label="Close image"
          >
            <X size={25} />
          </button>

          <div
            className="max-w-5xl w-full"
            onClick={(event) => event.stopPropagation()}
          >

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full max-h-[75vh] object-contain rounded-xl"
            />

            <h3 className="text-white text-center mt-5 text-xl font-serif">
              {selectedImage.title}
            </h3>

          </div>

        </div>
      )}

      <Footer />
    </>
  )
}

export default Gallery
