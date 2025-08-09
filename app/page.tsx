import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Background from "@/components/Background";
import Features from "@/components/Features";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main className="bg-black text-white relative overflow-hidden">
      <Background />
      <Navbar />
      <div className="pt-16">
        <Hero />
        <Features />
        <CTA />
      </div>
    </main>
  );
}

