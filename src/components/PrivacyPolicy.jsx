import React from 'react'

const PrivacyPolicy = () => {
  return (
    <section className="bg-[#f5f2e6] pt-[140px] lg:pt-[170px] pb-24">
      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16">
        <h1 className="font-serif text-4xl lg:text-5xl text-[#2a3021] mb-8">Privacy Policy</h1>
        
        <div className="space-y-6 text-[#3a4030]">
          <div>
            <h2 className="font-serif text-2xl text-[#2a3021] mb-3">Introduction</h2>
            <p className="text-sm leading-relaxed">
              At Acre & Nest, we are committed to protecting your privacy. This Privacy Policy explains how we collect, 
              use, and safeguard your personal information when you visit our farmstay or use our services.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#2a3021] mb-3">Information We Collect</h2>
            <p className="text-sm leading-relaxed mb-3">
              We may collect the following types of information:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm ml-4">
              <li>Personal identification information (name, email address, phone number)</li>
              <li>Booking and reservation details</li>
              <li>Payment information (processed securely through third-party providers)</li>
              <li>Communication preferences</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#2a3021] mb-3">How We Use Your Information</h2>
            <p className="text-sm leading-relaxed mb-3">
              Your information is used to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm ml-4">
              <li>Process your bookings and reservations</li>
              <li>Communicate with you about your stay</li>
              <li>Improve our services and customer experience</li>
              <li>Send promotional materials (with your consent)</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#2a3021] mb-3">Data Security</h2>
            <p className="text-sm leading-relaxed">
              We implement appropriate security measures to protect your personal information from unauthorized access, 
              alteration, disclosure, or destruction.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#2a3021] mb-3">Contact Us</h2>
            <p className="text-sm leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at{' '}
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

export default PrivacyPolicy
