"use client";

import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import InstructorSection from "@/components/InstructorSection";
import CTA1 from "@/components/CTA1";
import Features from "@/components/Features";
import ProductSection from "@/components/ProductSection";
import PricingSection from "@/components/PricingSection";
import FAQ from "@/components/FAQ";
import CTA2 from "@/components/CTA2";
import Footer from "@/components/Footer";

export default function Home() {

  return (
    <main className='w-full min-h-screen p-0 m-0'>
      <Hero />
      <AboutUs />
      <InstructorSection />
      <CTA1 />
      <Features />
      <ProductSection />
      <PricingSection />
      <FAQ />
      <CTA2 />
      <Footer />
    </main>
  );
}
