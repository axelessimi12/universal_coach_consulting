import React from "react";
import Header from "../src/components/Header";
import HeroSection from "../src/components/HeroSection";
import Services from "../src/components/Services";
import UniqueApproach from "../src/components/UniqueApproach";
import Testimonials from "../src/components/Testimonials";
import ContactSection from "../src/components/ContactSection";
import Footer from "../src/components/Footer";

function App() {
  return (
    <>
      <Header />
      <HeroSection />
      <Services />
      <UniqueApproach />
      <Testimonials />
      <ContactSection />
      <Footer />
    </>
  );
}

export default App;
