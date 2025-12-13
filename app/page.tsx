"use client";

import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import VisionMissionSection from "@/components/landing/VisionMissionSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import FranchiseBenefitsSection from "@/components/landing/FranchiseBenefitsSection";
import NetworkSection from "@/components/landing/NetworkSection";
import TestimonialSection from "@/components/landing/TestimonialSection";
import Footer from "@/components/landing/Footer";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <main className="min-h-screen font-sans selection:bg-purple-100 selection:text-purple-900">
      <HeroSection />
      <AboutSection />
      <VisionMissionSection />
      <FeaturesSection />
      <FranchiseBenefitsSection />
      <NetworkSection />
      <TestimonialSection />
      <Footer />

      {/* Global decorative elements if needed */}
      <div className="fixed inset-0 pointer-events-none z-[-1] bg-slate-50 opacity-50" />
    </main>
  );
}
