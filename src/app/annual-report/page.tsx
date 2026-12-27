import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const annualReportContent = (
  <div style={{ padding: "2rem var(--pad-x)" }}>
    <h1 style={{ fontSize: "clamp(1.6rem, 3vw, 2.25rem)", fontWeight: 700, color: "var(--navy)", marginBottom: "1rem" }}>
      Annual Report
    </h1>
    <p style={{ fontSize: "1.0625rem", color: "var(--gray-500)", lineHeight: 1.75, marginBottom: "1.5rem" }}>
      Bloom Care Foundation Kenya's annual report details our impact, programs, and financial stewardship year over year. As a registered PBO under the PBO Act No. 18 of 2013, we transparently report our activities and outcomes.
    </p>
    <div style={{ display: "flex", gap: 12, marginBottom: "1.5rem" }}>
      <a href="/donate" className="btn btn--primary" style={{ padding: "10px 20px", fontSize: "0.875rem" }}>
        Support Our Work
      </a>
      <a href="/">Return Home</a>
    </div>
    <p style={{ fontSize: "0.875rem", color: "var(--gray-500)", lineHeight: 1.5 }}>
      Reg. No. NGO-7WULB5J · PBO Act No. 18 of 2013
    </p>
  </div>
);

export default function AnnualReportPage() {
  return (
    <main style={{ paddingTop: "64px" }}>
      <Nav />
      <div>{annualReportContent}</div>
      <Footer />
    </main>
  );
}