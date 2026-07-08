import { Archivo, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

const SITE_URL = "https://eishatabassum.dev";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Eisha | Software Engineer · Full-Stack Web Developer",
    template: "%s | Eisha",
  },
  description:
    "Eisha (Eisha Tabassum) is a software engineer who helps founders and teams turn business problems into reliable, shipped products. 4+ years full-stack (React, Next.js, Node.js, MongoDB). Available for freelance, contract, and full-time work.",
  keywords: [
    "Eisha Tabassum",
    "Software Engineer",
    "Freelance Software Engineer",
    "Freelance Web Developer",
    "Hire Full Stack Developer",
    "MVP Development",
    "Full Stack Developer",
    "React.js Developer",
    "Next.js Developer",
    "Node.js Developer",
    "MongoDB",
    "REST API",
    "Web Developer Lahore Pakistan",
    "Remote Software Engineer",
  ],
  authors: [{ name: "Eisha Tabassum", url: SITE_URL }],
  creator: "Eisha Tabassum",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Eisha | Software Engineer",
    description:
      "Software engineer who turns business problems into reliable, shipped products. Full-stack (React, Next.js, Node, MongoDB). Freelance, contract & full-time.",
    siteName: "Eisha — Software Engineer",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eisha | Software Engineer",
    description:
      "Software engineer solving real business problems, end to end. Full-stack — React, Next.js, Node, MongoDB. Available for freelance, contract & full-time.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport = {
  themeColor: "#0a0a0a",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Eisha Tabassum",
  jobTitle: "Software Engineer",
  url: SITE_URL,
  email: "mailto:eishatab.dev@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressCountry: "Pakistan",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Agriculture, Faisalabad",
  },
  knowsAbout: [
    "Software Engineering",
    "Problem Solving",
    "Full Stack Web Development",
    "REST API Design",
    "React.js",
    "Next.js",
    "Node.js",
    "MongoDB",
    "MVP Development",
    "Application Performance Optimization",
  ],
  sameAs: ["https://github.com/EishaTab", "https://www.linkedin.com/in/eishatab/"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} ${manrope.variable} ${jetbrains.variable}`}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
