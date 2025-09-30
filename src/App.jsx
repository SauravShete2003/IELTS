import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <div className="relative min-h-screen hero-gradient">
        <Navbar />
        <main className="pt-24">
          <Hero />
          <Features />
          <Testimonials />
        </main>
        <Footer />
      </div>
    </>
  );
}