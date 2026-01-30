import type { Metadata } from "next";
import Services from "@/components/sections/Services";
import CTA from "@/components/sections/CTA";
import { businessInfo, contact } from "@/data/business-info";

export const metadata: Metadata = {
  title: "Our Services | Lukasz Home Improvement",
  description:
    "Professional plumbing services including drain cleaning, pipe repair, leak detection, water heater maintenance, and more. 24/7 emergency service available.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-navy-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Comprehensive plumbing solutions for residential and commercial properties
          </p>
        </div>
      </section>

      <Services showAll />

      {/* Service Details Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="font-serif text-3xl font-bold text-navy-900 mb-6">
                Residential Plumbing Services
              </h2>
              <p className="text-gray-600 mb-6">
                From minor repairs to major installations, our team handles all your home plumbing needs with expertise and care. We understand that plumbing issues can disrupt your daily life, which is why we respond quickly and work efficiently.
              </p>
              <ul className="space-y-3">
                {businessInfo.services.slice(0, 4).map((service) => (
                  <li key={service} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-gold-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold text-navy-900 mb-6">
                Commercial Plumbing Services
              </h2>
              <p className="text-gray-600 mb-6">
                We provide reliable commercial plumbing services to keep your business running smoothly. Our team understands the unique challenges of commercial properties and delivers solutions that minimize downtime.
              </p>
              <ul className="space-y-3">
                {businessInfo.services.slice(4).map((service) => (
                  <li key={service} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-gold-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Service Banner */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 rounded-lg shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-navy-900">24/7 Emergency Service</h3>
                <p className="text-gray-600">Plumbing emergencies don&apos;t wait, and neither do we. Call us anytime.</p>
              </div>
            </div>
            <a
              href={`tel:${contact.phone}`}
              className="bg-navy-900 text-white px-8 py-4 rounded font-semibold hover:bg-navy-800 transition-colors duration-200 whitespace-nowrap"
            >
              {contact.phone}
            </a>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
