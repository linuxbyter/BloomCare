import "./globals.css";
import Hero from "@/components/Hero";
import Programs from "@/components/Programs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main style={{ paddingTop: "64px" }}>
      <Hero />
      <Programs />
      <Contact />
      <Footer />
    </main>
  );
}