
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MapPin,
  MessageCircle,
  Sparkles,
  Star,
  Send,
  ShieldCheck,
  Clock3,
  ThumbsUp,
  Quote,
  ChevronRight,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ServiceEnquiryModal from '../components/ServiceEnquiryModal'
import { services } from '../data/services'

const ServiceDetails = () => {
  const { serviceId } = useParams()
  const [showEnquiry, setShowEnquiry] = useState(false)

  const [feedback, setFeedback] = useState({
    name: '',
    rating: 5,
    message: '',
  })

  const [reviews, setReviews] = useState([])
  const [feedbackSuccess, setFeedbackSuccess] = useState(false)

  const service = services.find((item) => item.id === serviceId)

  const storageKey = `treeview-feedback-${serviceId}`

  useEffect(() => {
    const savedReviews = localStorage.getItem(storageKey)

    if (savedReviews) {
      try {
        setReviews(JSON.parse(savedReviews))
      } catch {
        setReviews([])
      }
    } else {
      setReviews([])
    }
  }, [storageKey])

  if (!service) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-[65vh] flex-col items-center justify-center bg-[#fafbf7] px-5 text-center">
          <h1 className="font-serif text-4xl text-[#294332]">
            Service Not Found
          </h1>
          <p className="mt-3 text-sm text-[#7d887b]">
            The service you are looking for is not available.
          </p>
          <Link
            to="/services"
            className="mt-6 rounded-full bg-[#294332] px-7 py-3 text-sm font-bold text-white"
          >
            Back to Services
          </Link>
        </main>
        <Footer />
      </>
    )
  }

  const Icon = service.icon

  const galleryImages = [
    service.image,
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=85&w=1000',
    'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=85&w=1000',
  ]

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((total, review) => total + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : '0.0'

  const handleFeedback = (e) => {
    e.preventDefault()

    const newReview = {
      id: Date.now(),
      name: feedback.name.trim(),
      rating: Number(feedback.rating),
      message: feedback.message.trim(),
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    }

    const updatedReviews = [newReview, ...reviews]

    setReviews(updatedReviews)
    localStorage.setItem(storageKey, JSON.stringify(updatedReviews))

    setFeedback({
      name: '',
      rating: 5,
      message: '',
    })

    setFeedbackSuccess(true)
  }

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#fafbf7]">

        {/* HERO */}
        <section className="relative flex min-h-[480px] items-end overflow-hidden sm:min-h-[580px] lg:min-h-[650px]">
          <img
            src={service.image}
            alt={service.title}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#10271b]/90 via-[#10271b]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10271b]/80 via-transparent to-black/10" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 lg:px-8 lg:pb-24">

            <Link
              to="/services"
              className="mb-9 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <ArrowLeft size={15} />
              Back to All Services
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold tracking-[2px] text-white backdrop-blur-md sm:text-xs">
                <Sparkles size={14} className="text-[#d9c99c]" />
                TREE VIEW EXPERIENCE
              </div>

              <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#d9c99c]">
                {service.subtitle}
              </p>

              <h1 className="font-serif text-4xl leading-[1.15] text-white sm:text-6xl lg:text-7xl">
                {service.title}
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
                {service.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-white/80 sm:text-sm">
                <span className="flex items-center gap-2">
                  <MapPin size={17} className="text-[#d9c99c]" />
                  Khajuraho, India
                </span>

                <span className="h-1 w-1 rounded-full bg-white/50" />

                <span className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-[#d9c99c]" />
                  Guest Assistance
                </span>
              </div>

              <button
                onClick={() => setShowEnquiry(true)}
                className="mt-9 inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#d9c99c] px-8 py-4 text-sm font-bold text-[#294332] shadow-lg transition hover:-translate-y-1 hover:bg-white"
              >
                Make an Enquiry
                <ArrowRight size={18} />
              </button>
            </motion.div>
          </div>
        </section>

        {/* BREADCRUMB */}
        <div className="border-b border-[#e8ecdf] bg-white px-5 py-4 lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center gap-2 text-xs text-[#8a9585]">
            <Link to="/" className="hover:text-[#456b49]">Home</Link>
            <ChevronRight size={13} />
            <Link to="/services" className="hover:text-[#456b49]">Services</Link>
            <ChevronRight size={13} />
            <span className="font-semibold text-[#456b49]">{service.title}</span>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <section className="px-5 py-14 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_350px] lg:gap-16">

            <div>
              {/* INTRO */}
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#eaf0e5]">
                  <Icon size={30} className="text-[#456b49]" />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#78936a]">
                    DISCOVER MORE
                  </p>
                  <h2 className="mt-1 font-serif text-3xl text-[#294332] sm:text-4xl">
                    About This Service
                  </h2>
                </div>
              </div>

              <p className="mt-7 text-sm leading-8 text-[#707d6e] sm:text-base">
                {service.description} Our team is here to assist guests
                with their requirements and make their visit to Khajuraho
                more convenient.
              </p>

              {/* DETAILS */}
              <div className="mt-12">
                <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#78936a]">
                  SERVICE INFORMATION
                </p>

                <h3 className="mt-2 font-serif text-3xl text-[#294332]">
                  What You Can Expect
                </h3>

                <div className="mt-7 space-y-5">
                  {service.details.map((detail, index) => (
                    <motion.div
                      key={detail}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 }}
                      className="flex items-start gap-4"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eaf0e5]">
                        <Check size={16} className="text-[#456b49]" />
                      </span>

                      <p className="pt-1 text-sm leading-7 text-[#657361]">
                        {detail}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* HIGHLIGHTS */}
              <div className="mt-14">
                <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#78936a]">
                  WHY CHOOSE US
                </p>

                <h3 className="mt-2 font-serif text-3xl text-[#294332]">
                  Service Highlights
                </h3>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 rounded-2xl border border-[#e7ebdf] bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf2e9]">
                        <Check size={17} className="text-[#456b49]" />
                      </div>

                      <span className="text-sm font-medium text-[#596a57]">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* GALLERY */}
              <div className="mt-16">
                <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#78936a]">
                  VISUAL EXPERIENCE
                </p>

                <h3 className="mt-2 font-serif text-3xl text-[#294332]">
                  Explore Our Gallery
                </h3>

                <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5">
                  {galleryImages.map((image, index) => (
                    <div
                      key={image}
                      className={`group overflow-hidden rounded-2xl ${
                        index === 0 ? 'col-span-2 h-[230px] sm:h-[350px]' : 'h-[145px] sm:h-[220px]'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${service.title} gallery ${index + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>

                <p className="mt-3 text-[11px] text-[#929b8d]">
                  Illustrative images. Actual service photos should be added before launch.
                </p>
              </div>

              {/* FEEDBACK */}
              <div id="feedback" className="mt-20 scroll-mt-24">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#78936a]">
                      GUEST EXPERIENCES
                    </p>

                    <h3 className="mt-2 font-serif text-3xl text-[#294332] sm:text-4xl">
                      Customer Feedback
                    </h3>

                    <p className="mt-3 text-sm text-[#7d887b]">
                      Share your experience and help other guests.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#e7ebdf] bg-white px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Star size={20} fill="#d9b96e" className="text-[#d9b96e]" />
                      <span className="font-serif text-3xl text-[#294332]">
                        {averageRating}
                      </span>
                    </div>
                    <p className="mt-1 text-[10px] text-[#8a9585]">
                      {reviews.length} customer reviews
                    </p>
                  </div>
                </div>

                {/* FEEDBACK FORM */}
                <form
                  onSubmit={handleFeedback}
                  className="mt-8 rounded-[26px] border border-[#e7ebdf] bg-white p-5 shadow-sm sm:p-8"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf2e9]">
                      <Quote size={22} className="text-[#456b49]" />
                    </div>

                    <div>
                      <h4 className="font-serif text-xl text-[#294332]">
                        Write Your Review
                      </h4>
                      <p className="mt-1 text-xs text-[#8a9585]">
                        Your feedback matters to us.
                      </p>
                    </div>
                  </div>

                  <div className="mt-7">
                    <label className="text-xs font-bold text-[#294332]">
                      Your Rating
                    </label>

                    <div className="mt-3 flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <button
                          key={rating}
                          type="button"
                          onClick={() =>
                            setFeedback({ ...feedback, rating })
                          }
                          aria-label={`Rate ${rating} stars`}
                          className="transition hover:scale-110"
                        >
                          <Star
                            size={29}
                            fill={
                              rating <= feedback.rating
                                ? '#d9b96e'
                                : 'transparent'
                            }
                            className={
                              rating <= feedback.rating
                                ? 'text-[#d9b96e]'
                                : 'text-[#d9dfd5]'
                            }
                          />
                        </button>
                      ))}

                      <span className="ml-2 text-xs font-semibold text-[#78936a]">
                        {feedback.rating}/5
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-bold text-[#294332]">
                        Your Name *
                      </label>
                      <input
                        required
                        minLength={2}
                        maxLength={60}
                        value={feedback.name}
                        onChange={(e) =>
                          setFeedback({ ...feedback, name: e.target.value })
                        }
                        placeholder="Enter your name"
                        className="w-full rounded-xl border border-[#e5e9df] bg-[#fafbf7] px-4 py-3.5 text-sm outline-none transition focus:border-[#78936a]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold text-[#294332]">
                        Service
                      </label>
                      <input
                        readOnly
                        value={service.title}
                        className="w-full rounded-xl border border-[#e5e9df] bg-[#f1f3ed] px-4 py-3.5 text-sm text-[#71806e] outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label className="mb-2 block text-xs font-bold text-[#294332]">
                      Your Experience *
                    </label>

                    <textarea
                      required
                      minLength={5}
                      maxLength={500}
                      rows={4}
                      value={feedback.message}
                      onChange={(e) =>
                        setFeedback({
                          ...feedback,
                          message: e.target.value,
                        })
                      }
                      placeholder="Tell us about your experience..."
                      className="w-full resize-none rounded-xl border border-[#e5e9df] bg-[#fafbf7] px-4 py-3.5 text-sm outline-none transition focus:border-[#78936a]"
                    />
                    <p className="mt-1 text-right text-[10px] text-[#9aa394]">
                      {feedback.message.length}/500
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="mt-6 inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#294332] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#456b49]"
                  >
                    Submit Feedback
                    <Send size={16} />
                  </button>

                  {feedbackSuccess && (
                    <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#edf5e9] p-4 text-sm text-[#456b49]">
                      <ThumbsUp size={18} />
                      Thank you! Your feedback has been saved on this device.
                    </div>
                  )}
                </form>

                {/* REVIEWS LIST */}
                <div className="mt-10">
                  <h4 className="font-serif text-2xl text-[#294332]">
                    Guest Reviews
                  </h4>

                  {reviews.length === 0 ? (
                    <div className="mt-5 rounded-2xl border border-dashed border-[#dce4d5] bg-white p-8 text-center">
                      <MessageCircle size={30} className="mx-auto text-[#a2b198]" />
                      <p className="mt-3 font-semibold text-[#456b49]">
                        Be the first to share your feedback
                      </p>
                      <p className="mt-2 text-xs text-[#929b8d]">
                        Your review will appear here after submission.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-5 space-y-4">
                      {reviews.map((review) => (
                        <div
                          key={review.id}
                          className="rounded-2xl border border-[#e7ebdf] bg-white p-5 sm:p-6"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf0e5] font-serif text-lg font-bold text-[#456b49]">
                                {review.name.charAt(0).toUpperCase()}
                              </div>

                              <div>
                                <p className="text-sm font-bold text-[#294332]">
                                  {review.name}
                                </p>
                                <p className="mt-1 text-[10px] text-[#9aa394]">
                                  {review.date}
                                </p>
                              </div>
                            </div>

                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  size={13}
                                  fill={
                                    star <= review.rating
                                      ? '#d9b96e'
                                      : 'transparent'
                                  }
                                  className={
                                    star <= review.rating
                                      ? 'text-[#d9b96e]'
                                      : 'text-[#d9dfd5]'
                                  }
                                />
                              ))}
                            </div>
                          </div>

                          <p className="mt-4 text-sm leading-7 text-[#707d6e]">
                            {review.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ENQUIRY SIDEBAR */}
            <aside className="h-fit lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[26px] border border-[#e7ebdf] bg-white shadow-lg shadow-[#294332]/5">
                <div className="bg-[#294332] p-7 text-white">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                    <Icon size={25} className="text-[#d9c99c]" />
                  </div>

                  <p className="mt-5 text-[10px] font-bold uppercase tracking-[3px] text-[#d9c99c]">
                    PLAN YOUR EXPERIENCE
                  </p>

                  <h3 className="mt-2 font-serif text-3xl">
                    Interested in this service?
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/65">
                    Get in touch with our team for information and assistance.
                  </p>
                </div>

                <div className="space-y-5 p-6">
                  <div className="flex items-center gap-3">
                    <Clock3 size={19} className="text-[#78936a]" />
                    <span className="text-xs text-[#657361]">
                      Enquire about availability
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin size={19} className="text-[#78936a]" />
                    <span className="text-xs text-[#657361]">
                      Khajuraho, Madhya Pradesh
                    </span>
                  </div>

                  <button
                    onClick={() => setShowEnquiry(true)}
                    className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#294332] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#456b49]"
                  >
                    Make an Enquiry
                    <ArrowRight size={17} />
                  </button>

                  <Link
                    to="/services"
                    className="flex min-h-[48px] w-full items-center justify-center rounded-xl border border-[#e5e9df] px-5 py-3 text-sm font-semibold text-[#456b49] transition hover:bg-[#edf2e9]"
                  >
                    Explore Other Services
                  </Link>

                  <p className="text-center text-[10px] leading-5 text-[#a0a99a]">
                    Contact the property to confirm service details and availability.
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-[#e7ebdf] bg-[#edf2e9] p-5">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={23} className="text-[#456b49]" />
                  <p className="text-sm font-bold text-[#294332]">
                    Personal Guest Assistance
                  </p>
                </div>
                <p className="mt-2 text-xs leading-6 text-[#70806b]">
                  Our team is available to help with your service enquiries.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="bg-[#294332] px-5 py-16 text-center sm:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#d9c99c]">
              TREE VIEW HOME STAY
            </p>

            <h2 className="mt-4 font-serif text-3xl leading-tight text-white sm:text-5xl">
              Make Your Khajuraho
              <span className="italic text-[#d9c99c]"> Experience Special.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/65">
              Have questions about this service? Send us an enquiry and
              our team will assist you.
            </p>

            <button
              onClick={() => setShowEnquiry(true)}
              className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#d9c99c] px-8 py-4 text-sm font-bold text-[#294332] transition hover:bg-white"
            >
              Enquire Now
              <ArrowRight size={18} />
            </button>
          </div>
        </section>
      </main>

      {showEnquiry && (
        <ServiceEnquiryModal
          service={service}
          onClose={() => setShowEnquiry(false)}
        />
      )}

      <Footer />
    </>
  )
}

export default ServiceDetails
