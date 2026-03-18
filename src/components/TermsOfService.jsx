import React from 'react'

const TermsOfService = () => {
  return (
    <section className="bg-[#f5f2e6] pt-[140px] lg:pt-[170px] pb-24">
      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16">
        <h1 className="font-serif text-4xl lg:text-5xl text-[#2a3021] mb-8">Terms of Service</h1>
        
        <div className="space-y-6 text-[#3a4030]">
          <div>
            <h2 className="font-serif text-2xl text-[#2a3021] mb-3">Acceptance of Terms</h2>
            <p className="text-sm leading-relaxed">
              By accessing and using Acre & Nest's services, you accept and agree to be bound by the terms and 
              provisions of this agreement.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#2a3021] mb-3">Booking and Reservations</h2>
            <p className="text-sm leading-relaxed mb-3">
              When making a booking:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm ml-4">
              <li>All bookings are subject to availability</li>
              <li>A deposit may be required to confirm your reservation</li>
              <li>Cancellation policies apply as per our booking terms</li>
              <li>Full payment is required prior to or upon arrival</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#2a3021] mb-3">Guest Responsibilities</h2>
            <p className="text-sm leading-relaxed mb-3">
              As a guest, you agree to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm ml-4">
              <li>Respect the property and other guests</li>
              <li>Follow all safety guidelines and farm rules</li>
              <li>Report any damages or issues immediately</li>
              <li>Supervise children at all times</li>
              <li>Not engage in any illegal activities on the premises</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#2a3021] mb-3">Liability</h2>
            <p className="text-sm leading-relaxed">
              While we strive to ensure your safety and comfort, Acre & Nest is not liable for any personal injury, 
              loss, or damage to personal property during your stay, except where caused by our negligence.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#2a3021] mb-3">Cancellation Policy</h2>
            <p className="text-sm leading-relaxed">
              Cancellations must be made at least 48 hours prior to your scheduled arrival for a full refund. 
              Cancellations made within 48 hours may be subject to charges.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#2a3021] mb-3">Changes to Terms</h2>
            <p className="text-sm leading-relaxed">
              We reserve the right to modify these terms at any time. Continued use of our services constitutes 
              acceptance of any changes.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#2a3021] mb-3">Contact Information</h2>
            <p className="text-sm leading-relaxed">
              For questions regarding these terms, please contact us at{' '}
              <a href="mailto:info@acreandnest.com" className="text-[#3c7c45] hover:underline">
                info@acreandnest.com
              </a>
            </p>
          </div>

          <p className="text-xs text-gray-500 mt-8">
            Last updated: February 2026
          </p>
        </div>
      </div>
    </section>
  )
}

export default TermsOfService
