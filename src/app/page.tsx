import "./globals.css";
import Hero from "@/components/Hero";
import Programs from "@/components/Programs";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const team = [
  { initials: "AK", name: "Agnes Nyawira Kionga", role: "Chairperson", bg: "var(--navy)" },
  { initials: "AM", name: "Alice Njeri Mukiri", role: "Secretary", bg: "var(--teal)" },
  { initials: "JM", name: "Julia Wanjiru Mukundi", role: "Treasurer", bg: "var(--purple)" },
  { initials: "EK", name: "Everline Wangari Pius", role: "Director", bg: "var(--rose)" },
  { initials: "PM", name: "Peter Makau Musyoka", role: "Director", bg: "var(--gold)" },
];

export default function HomePage() {
  return (
    <main style={{ paddingTop: "64px" }}>
      <Hero />
      <Programs />
      <ContactForm />
      <Footer />
    </main>
  );
}