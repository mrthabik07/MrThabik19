import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";
import "../styles/film.css";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const title = `${profile.name} — ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description: profile.description,
  applicationName: profile.brand,
  authors: [{ name: profile.name, url: profile.site }],
  keywords: ["Thaseen Shabik", "EEE engineer", "FANUC robot programming", "VMC G-code", "die casting", "TVS Sundaram-Clayton", "portfolio"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: profile.site,
    siteName: profile.brand,
    title,
    description: profile.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${profile.name} — cinematic portfolio` }],
  },
  twitter: { card: "summary_large_image", title, description: profile.description, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#07060a", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.brand,
  jobTitle: profile.role,
  url: profile.site,
  address: { "@type": "PostalAddress", addressLocality: "Dindigul", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Govt Polytechnic College, Usilampatti" },
  knowsLanguage: ["Tamil", "English"],
  knowsAbout: profile.skills,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>
          <p style={{ position: "fixed", inset: 0, display: "grid", placeItems: "center", background: "#07060a", color: "#fff", padding: 24, textAlign: "center" }}>
            {profile.name} — {profile.role}. This cinematic portfolio needs JavaScript.
          </p>
        </noscript>
      </body>
    </html>
  );
}
