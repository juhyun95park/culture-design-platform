"use client";

import { useState, Suspense } from "react";
import dynamic from "next/dynamic";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import UseCaseSection from "@/components/UseCaseSection";
import DemoSection from "@/components/DemoSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import RegistrationModal from "@/components/RegistrationModal";
import AmbientMotionBackground from "@/components/AmbientMotionBackground";

// Dynamic import for 3D scene to avoid SSR issues
const Scene3D = dynamic(() => import("@/components/Scene3D"), {
  ssr: false,
  loading: () => null,
});

export default function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Main Content */}
      <main>
        <HeroSection onOpenModal={openModal} />
        <ProblemSection />
        <SolutionSection />
        <UseCaseSection />
        <DemoSection />
        <CTASection onOpenModal={openModal} />
      </main>

      <Footer />

      {/* Registration Modal */}
      <RegistrationModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
