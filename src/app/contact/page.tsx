import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact Us | Lukasz Home Improvement",
  description:
    "Get in touch with Lukasz Home Improvement for professional plumbing services. 24/7 emergency service available. Free estimates.",
};

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-navy-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Ready to solve your plumbing problems? Get in touch today.
          </p>
        </div>
      </section>

      <Contact />

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-navy-900 mb-6 text-center">
              Service Area
            </h2>
            <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-gray-600">
                  Serving Hillsborough Township, NJ and surrounding areas
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  127 Hollow Oak Ct, Hillsborough Township, NJ 08844
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
