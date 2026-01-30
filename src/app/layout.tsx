import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Lukasz Home Improvement | Professional Plumbing Services",
  description:
    "Expert plumbers you can trust, 24/7 leak repair guaranteed. Licensed and insured plumbing services in Hillsborough Township, NJ. Drain cleaning, pipe repair, leak detection, and more.",
  keywords: [
    "plumber",
    "plumbing services",
    "emergency plumber",
    "leak repair",
    "drain cleaning",
    "Hillsborough Township",
    "NJ plumber",
  ],
  authors: [{ name: "Lukasz Home Improvement" }],
  openGraph: {
    title: "Lukasz Home Improvement | Professional Plumbing Services",
    description:
      "Expert plumbers you can trust, 24/7 leak repair guaranteed. Licensed and insured plumbing services.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
