import type { Metadata } from "next";
import Portfolio from "@/components/sections/Portfolio";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Our Work | Lukasz Home Improvement",
  description:
    "View our portfolio of completed plumbing projects. Quality workmanship from Lukasz Home Improvement in Hillsborough Township, NJ.",
};

export default function PortfolioPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-navy-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Our Work
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Browse our portfolio of completed plumbing projects
          </p>
        </div>
      </section>

      <Portfolio showAll />
      <CTA />
    </>
  );
}
