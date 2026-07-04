import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import HowItWorks from "@/components/HowItWorks";
import Innovation from "@/components/Innovation";
import Architecture from "@/components/Architecture";
import Impact from "@/components/Impact";
import Roadmap from "@/components/Roadmap";
import Competition from "@/components/Competition";
import FutureDemo from "@/components/FutureDemo";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020c1b] text-slate-200">
      <Navbar />
      <Hero />
      <div className="section-divider mx-6" />
      <Problem />
      <div className="section-divider mx-6" />
      <Solution />
      <div className="section-divider mx-6" />
      <HowItWorks />
      <div className="section-divider mx-6" />
      <Innovation />
      <div className="section-divider mx-6" />
      <Architecture />
      <div className="section-divider mx-6" />
      <Impact />
      <div className="section-divider mx-6" />
      <Roadmap />
      <div className="section-divider mx-6" />
      <Competition />
      <div className="section-divider mx-6" />
      <FutureDemo />
      <Footer />
    </main>
  );
}
