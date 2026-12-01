
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F5EF] text-[#302019]">

      {/* Announcement Bar */}
      <div className="bg-[#302019] px-4 py-3 text-center text-xs tracking-widest text-white">
        CRAFTED WITH PASSION. SERVED WITH LOVE.
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Main Hero */}
      <Hero />

      {/* About Brew Haveen */}
      <About />

      {/* Coffee Menu */}
      <Menu />

      {/* Contact and Footer */}
      <Contact />

    </main>
  );
}
