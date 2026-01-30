import { contact } from "@/data/business-info";

export default function CTA() {
  return (
    <section className="py-16 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-2">
              Need Emergency Plumbing Service?
            </h2>
            <p className="text-xl text-gray-300">
              We&apos;re available 24/7 to handle your urgent plumbing needs.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={`tel:${contact.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-gold-500 text-navy-900 px-8 py-4 rounded font-semibold text-lg hover:bg-gold-400 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call {contact.phone}
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded font-semibold text-lg hover:bg-white hover:text-navy-900 transition-colors duration-200"
            >
              Get Free Estimate
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
