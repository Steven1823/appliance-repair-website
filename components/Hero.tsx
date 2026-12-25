'use client'

import React, { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { Phone, ChevronLeft, ChevronRight } from 'lucide-react'
import { useBooking } from './BookingProvider'

const heroSlides = [
  {
    video: '/Video.mov',
    poster: '/image0.jpeg',
    title: 'Broken Home Appliance?',
    subtitle: "We've got the fix.",
    description: 'Our certified technicians are dedicated to providing professional, honest, and dependable appliance repair services in Nairobi, Nakuru and surrounding regions.',
  },
  {
    video: '/Video_1.mov',
    poster: '/image1.jpeg',
    title: 'Fast & Reliable',
    subtitle: 'Same-Day Service Available',
    description: 'We understand the urgency when your appliances break down. Our team is ready to provide quick, efficient repairs to get your life back to normal.',
  },
  {
    image: '/image2.jpeg',
    title: 'Expert Technicians',
    subtitle: 'Certified & Experienced',
    description: 'Our team of certified professionals has years of experience repairing all major appliance brands with guaranteed satisfaction.',
  },
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [requestStatus, setRequestStatus] = useState('')
  const [requestWhatsAppUrl, setRequestWhatsAppUrl] = useState('')
  const { openBooking } = useBooking()

  const nextSlide = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    setTimeout(() => setIsAnimating(false), 600)
  }, [isAnimating])

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide()
    }, 6000)
    return () => clearInterval(timer)
  }, [nextSlide])

  const prevSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
    setTimeout(() => setIsAnimating(false), 600)
  }

  const slide = heroSlides[currentSlide]

  function submitServiceRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const address = String(data.get('address') ?? '').trim()
    const postalCode = String(data.get('postalCode') ?? '').trim()
    const preferredDate = String(data.get('preferredDate') ?? '').trim()
    const preferredTime = String(data.get('preferredTime') ?? '').trim()
    const whatsappMessage = [
      '*APPLICARE HOME SERVICE REQUEST*',
      '',
      `*Name:* ${name}`,
      `*Phone:* ${phone}`,
      ...(email ? [`*Email:* ${email}`] : []),
      `*Address:* ${address || 'Not provided'}`,
      `*Postal code:* ${postalCode || 'Not provided'}`,
      `*Preferred date:* ${preferredDate || 'Flexible'}`,
      `*Preferred time:* ${preferredTime || 'Flexible'}`,
    ].join('\n')
    const whatsAppUrl = `https://wa.me/254704118177?${new URLSearchParams({ text: whatsappMessage }).toString()}`
    setRequestWhatsAppUrl(whatsAppUrl)
    setRequestStatus('')
    window.open(whatsAppUrl, '_blank', 'noopener,noreferrer')
    setRequestStatus('WhatsApp opened with your service request. Review it and press Send to submit it.')
    form.reset()
  }

  return (
    <section 
      className="relative min-h-[68vh] md:min-h-[74vh] xl:min-h-[78vh] flex items-center pt-20 md:pt-12 xl:pt-8 overflow-hidden transition-all duration-700"
    >
      {/* Video or Image Background */}
      {slide.video ? (
        <video
          key={currentSlide}
          autoPlay
          loop
          muted
          playsInline
          poster={slide.poster}
          className="absolute inset-0 w-full h-full object-cover bg-video"
        >
          <source src={slide.video} type="video/mp4" />
          <source src={slide.video} type="video/quicktime" />
        </video>
      ) : (
        <Image
          src={slide.image || '/image2.jpeg'}
          alt="Appliance repair service"
          fill
          sizes="100vw"
          quality={75}
          priority={true}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      
      {/* Animated background overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/60 to-black/40" />
      
      {/* Slide navigation arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 p-3 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 p-3 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'bg-orange-500 w-8' : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 xl:grid-cols-[1.12fr_0.88fr] gap-8 md:gap-10 items-start xl:items-center py-8 md:py-2 xl:py-0 relative z-10">
        {/* Left Content */}
        <div className="text-white space-y-6 max-w-2xl">
          <div 
            key={`badge-${currentSlide}`}
            className="inline-block bg-white text-gray-800 px-3 py-1 text-sm font-semibold animate-fadeInDown"
          >
            ✓ Your satisfaction is our top priority.
          </div>
          <h1 
            key={`title-${currentSlide}`}
            className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight animate-fadeInUp"
          >
            <span className="text-yellow-400">{slide.title}</span>
            <br />
            {slide.subtitle}
          </h1>
          <p 
            key={`desc-${currentSlide}`}
            className="text-lg text-gray-200 border-l-4 border-yellow-400 pl-4 animate-fadeInUp animation-delay-200"
          >
            {slide.description}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-4 animate-fadeInUp animation-delay-400">
            <button 
              onClick={openBooking}
              className="bg-orange-500 text-white px-8 py-4 font-bold whitespace-nowrap hover:bg-orange-600 hover:scale-110 transition-all duration-300 hover:shadow-2xl shadow-lg transform hover:-translate-y-1 text-lg rounded-lg"
            >
              ⭐ Get Free Quote
            </button>
            <a href="tel:0704118177" className="flex items-center gap-2 text-white font-semibold hover:text-yellow-400 transition-colors duration-300">
              <Phone size={20} className="animate-pulse" />
              0704 118 177
            </a>
          </div>
        </div>

        {/* Right - Booking Form */}
        <div className="bg-black/90 backdrop-blur-sm p-3 md:p-4 rounded-lg shadow-2xl w-full max-w-sm md:max-w-md xl:max-w-[440px] xl:ml-auto xl:mt-4 animate-fadeInRight transform hover:shadow-orange-500/20 transition-shadow duration-500">
          <h2 className="text-white text-lg md:text-xl font-bold mb-1">Request Your Services</h2>
          <p className="text-gray-300 text-[11px] md:text-xs mb-2">Schedule your home appliance repair online – 24/7 availability</p>
          
          <form onSubmit={submitServiceRequest} className="space-y-2">
            <input 
              type="text" 
              name="name"
              placeholder="Your Name" 
              aria-label="Your name"
              autoComplete="name"
              required
              className="w-full px-2.5 md:px-3 py-1.5 md:py-2 text-xs md:text-sm rounded bg-white border-2 border-gray-300 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none transition-all duration-300 shadow-sm" 
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <input 
                type="tel" 
                name="phone"
                placeholder="Phone" 
                aria-label="Phone number"
                autoComplete="tel"
                required
                className="w-full px-2.5 md:px-3 py-1.5 md:py-2 text-xs md:text-sm rounded bg-white border-2 border-gray-300 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none transition-all duration-300 shadow-sm" 
              />
              <input 
                type="email" 
                name="email"
                placeholder="Email" 
                aria-label="Email address"
                autoComplete="email"
                className="w-full px-2.5 md:px-3 py-1.5 md:py-2 text-xs md:text-sm rounded bg-white border-2 border-gray-300 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none transition-all duration-300 shadow-sm" 
              />
            </div>
            <input 
              type="text" 
              name="address"
              placeholder="Address" 
              aria-label="Service address"
              className="w-full px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm rounded bg-white border-2 border-gray-300 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none transition-all duration-300 shadow-sm"
            />
            <input 
              type="text" 
              name="postalCode"
              placeholder="ZIP Code" 
              aria-label="Postal code"
              className="w-full px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm rounded bg-white border-2 border-gray-300 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none transition-all duration-300 shadow-sm"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <input 
                type="date" 
                name="preferredDate"
                aria-label="Preferred date"
                className="w-full px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm rounded bg-white border-2 border-gray-300 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none transition-all duration-300 shadow-sm"
              />
              <input 
                type="time" 
                name="preferredTime"
                aria-label="Preferred time"
                className="w-full px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm rounded bg-white border-2 border-gray-300 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none transition-all duration-300 shadow-sm" 
              />
            </div>
            {requestStatus && (
              <p className="rounded bg-green-900/80 p-2 text-xs text-green-100" role="status">
                {requestStatus}
                {requestWhatsAppUrl && <a className="mt-1 block font-semibold underline" href={requestWhatsAppUrl} target="_blank" rel="noopener noreferrer">Reopen WhatsApp request</a>}
              </p>
            )}
            <button 
              type="submit" 
              className="w-full bg-orange-500 text-white py-2 text-xs md:text-sm font-bold hover:bg-orange-600 rounded transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
            >
              Send service request in WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
