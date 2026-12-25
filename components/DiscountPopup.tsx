'use client'

import React, { useState, useEffect } from 'react'
import { X, Mail, MessageCircle, Percent } from 'lucide-react'

export default function DiscountPopup() {
  const [isVisible, setIsVisible] = useState(false)
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [whatsAppUrl, setWhatsAppUrl] = useState('')
  const popupStorageKey = 'discountPopupDismissedAt_v2'

  useEffect(() => {
    // Show once per 12 hours unless user has not dismissed it.
    const dismissedAt = window.localStorage.getItem(popupStorageKey)
    if (dismissedAt) {
      const elapsedMs = Date.now() - Number(dismissedAt)
      const twelveHoursMs = 12 * 60 * 60 * 1000
      if (!Number.isNaN(elapsedMs) && elapsedMs < twelveHoursMs) {
        return
      }
    }

    // Show popup after a short delay.
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 1800)

    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsVisible(false)
    window.localStorage.setItem(popupStorageKey, String(Date.now()))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email) return

    const message = `Hello Applicare, I would like to ask about the 20% discount on my first repair.\nEmail: ${email}`
    const url = `https://wa.me/254704118177?${new URLSearchParams({ text: message }).toString()}`
    setWhatsAppUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
    setIsSubmitted(true)
  }

  if (!isVisible) return null

  return (
    <div className="fixed left-0 bottom-3 z-50 animate-slideInLeft">
      {/* Main Popup */}
      <div className="relative bg-gradient-to-b from-amber-400 to-orange-500 rounded-r-2xl shadow-2xl w-[280px] md:w-[296px] overflow-hidden">
        {/* Decorative circles on right edge */}
        <div className="absolute right-0 top-0 bottom-0 w-2.5 flex flex-col justify-around py-3">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="w-2.5 h-2.5 bg-gray-900 rounded-full -mr-1" />
          ))}
        </div>

        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 w-6 h-6 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center transition-all duration-300 hover:rotate-90"
          aria-label="Close popup"
        >
          <X size={14} className="text-white" />
        </button>

        {/* Content */}
        <div className="p-4 pl-6">
          {!isSubmitted ? (
            <>
              {/* Icon and Offer */}
              <div className="flex items-center gap-2 mb-1">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Percent className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">20% OFF</h3>
                  <p className="text-white/90 text-xs">Limited Time Offer</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-white text-sm font-medium mb-3 mt-3">
                Get 20% off your first repair!
              </p>

              {/* Email Form */}
              <form onSubmit={handleSubmit} className="space-y-2">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white/90 text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:bg-white transition-all duration-300"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-white text-amber-600 font-bold py-2.5 text-sm rounded-lg hover:bg-amber-50 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  Ask about this offer on WhatsApp
                </button>
              </form>

              {/* Terms */}
              <p className="text-white/70 text-[11px] text-center mt-2">
                Valid for new customers only. T&Cs apply.
              </p>
            </>
          ) : (
            /* Success State */
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Request sent</h3>
              <p className="text-white/90 text-sm">
                WhatsApp opened with your offer enquiry. Review the message and press Send. Applicare will confirm eligibility and current terms; this is not a discount code.
              </p>
              {whatsAppUrl && (
                <a className="mt-3 inline-block text-sm font-semibold text-white underline" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">
                  Reopen WhatsApp
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
