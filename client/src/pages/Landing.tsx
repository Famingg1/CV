import Hero from "@/components/Hero";
import TemplateGallery from "@/components/TemplateGallery";
import Features from "@/components/Features";
import FinalCTA from "@/components/FinalCTA";

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Hero />
      <TemplateGallery />
      <Features />
      <FinalCTA />
    </div>
  );
}
