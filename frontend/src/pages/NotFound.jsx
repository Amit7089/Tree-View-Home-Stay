
import { Link } from 'react-router-dom'
import { TreePine, ArrowLeft, Home } from 'lucide-react'

const NotFound = () => {
  return (
    <main className="min-h-screen bg-[#fafbf7] flex items-center justify-center px-5">

      <div className="max-w-xl text-center">

        <div className="w-20 h-20 rounded-full bg-[#e9f0e5] flex items-center justify-center mx-auto">
          <TreePine size={42} className="text-[#52764d]" />
        </div>

        <p className="text-[#78936a] font-bold tracking-[5px] text-xs mt-8">
          TREE VIEW HOME STAY
        </p>

        <h1 className="text-8xl sm:text-9xl font-serif text-[#456b49] mt-5">
          404
        </h1>

        <h2 className="text-3xl font-serif text-[#294332] mt-5">
          Lost Your Way?
        </h2>

        <p className="text-gray-500 leading-7 mt-5">
          The page you are looking for doesn't exist or may have been moved.
          Let's take you back to a peaceful place.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-3 bg-[#456b49] hover:bg-[#294c32] text-white px-8 py-4 rounded-full mt-9 font-semibold transition-all"
        >
          <Home size={19} />
          Back to Home
          <ArrowLeft size={18} />
        </Link>

      </div>

    </main>
  )
}

export default NotFound
