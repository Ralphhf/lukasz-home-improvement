import type { Metadata } from "next";
import About from "@/components/sections/About";
import CTA from "@/components/sections/CTA";
import Testimonials from "@/components/sections/Testimonials";

export const metadata: Metadata = {
  title: "About Us | Lukasz Home Improvement",
  description:
    "Learn about Lukasz Home Improvement - 10+ years of trusted plumbing services in Hillsborough Township, NJ. Licensed, insured, and committed to excellence.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-navy-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            About Us
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Your trusted partner for professional plumbing services
          </p>
        </div>
      </section>

      <About />
      <Testimonials />
      <CTA />
    </>
  );
}
