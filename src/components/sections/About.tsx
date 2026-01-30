import { businessInfo, contact } from "@/data/business-info";

export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">
              About {businessInfo.name}
            </h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-4">
                At {businessInfo.name}, we understand the importance of reliable and professional plumbing services. As a team of licensed and insured plumbers, we take pride in our expertise and commitment to exceptional customer satisfaction.
              </p>
              <p className="mb-4">
                Whether you&apos;re facing a sudden emergency or need assistance with a routine plumbing task, our skilled technicians are here to provide prompt and effective solutions.
              </p>
              <p>
                With {businessInfo.yearsInBusiness}+ years of experience and a deep understanding of the local area, we are equipped to tackle any plumbing challenge, big or small. We prioritize open communication, transparent pricing, and a customer-centric approach.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-8">
              <div>
                <p className="text-4xl font-bold text-navy-900">{businessInfo.yearsInBusiness}+</p>
                <p className="text-gray-600">Years Experience</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-navy-900">24/7</p>
                <p className="text-gray-600">Emergency Service</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-navy-900">100%</p>
                <p className="text-gray-600">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="font-semibold text-xl text-navy-900 mb-6">Why Choose Us?</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-navy-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Licensed & Insured</h4>
                  <p className="text-gray-600">Fully licensed professionals with comprehensive insurance coverage for your peace of mind.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-navy-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">24/7 Emergency Service</h4>
                  <p className="text-gray-600">Available around the clock for urgent plumbing emergencies whenever you need us.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-navy-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Transparent Pricing</h4>
                  <p className="text-gray-600">No hidden fees or surprises. Get upfront pricing before any work begins.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-navy-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Local Expertise</h4>
                  <p className="text-gray-600">Serving {contact.city} and surrounding areas with deep knowledge of local plumbing systems.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
