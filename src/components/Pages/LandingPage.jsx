import Navbar from "../Landing/Navbar";
import Hero from "../Landing/Hero";
import Logo from "../Landing/Logo";
import Features from "../Landing/Features";
import HowItWorks from "../Landing/HowItWorks";
import Portfolio from "../Landing/Portfolio";
import Pricing from "../Landing/Pricing";
import Testimonials from "../Landing/Testimonials";
import FAQ from "../Landing/FAQ";
import CTA from "../Landing/CTA";
import Footer from "../Landing/Footer";

export default function LandingPage() {
  return (
    <div className="bg-white text-gray-800">
      <Navbar />
      <Hero />
      <Features />
        <Logo />
      <HowItWorks />
      <Portfolio />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}