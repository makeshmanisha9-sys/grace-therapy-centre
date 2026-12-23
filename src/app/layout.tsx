import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuickContactBar from "@/components/QuickContactBar";
import { getOrganizationAndLocalBusinessSchema } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.gracemultitherapyandhearingcarecentre.com"
  ),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Grace Multi-Therapy & Hearing Care Centre | Sholinganallur, Chennai",
    template: "%s | Grace Multi-Therapy & Hearing Care Centre",
  },
  description:
    "Grace Multi-Therapy & Hearing Care Centre in Sholinganallur, Chennai. Speech Therapy, Occupational Therapy, Behavioural Therapy, Special Education, Physiotherapy, Early Intervention, Adult Rehabilitation, and Hearing Care.",
  keywords: [
    "Grace Multi-Therapy & Hearing Care Centre",
    "speech therapy in Sholinganallur",
    "speech therapy in Chennai",
    "occupational therapy in Chennai",
    "hearing care centre in Chennai",
    "child development centre in Chennai",
    "behavioural therapy in Chennai",
    "special education in Chennai",
    "early intervention therapy in Chennai",
    "paediatric rehabilitation in Chennai",
    "multitherapy centre in Chennai",
  ],
  authors: [{ name: "Grace Multi-Therapy & Hearing Care Centre" }],
  icons: {
    icon: "/images/grace-logo.jpg",
    apple: "/images/grace-logo.jpg",
  },
  openGraph: {
    title: "Grace Multi-Therapy & Hearing Care Centre | Sholinganallur, Chennai",
    description:
      "Better Communication • Brighter Future. Multidisciplinary Speech, Occupational, Behavioural, Special Education, Physiotherapy, Early Intervention, and Hearing Care in Sholinganallur, Chennai.",
    url: "/",
    siteName: "Grace Multi-Therapy & Hearing Care Centre",
    images: [
      {
        url: "/images/grace-logo.jpg",
        width: 800,
        height: 800,
        alt: "Grace Multi-Therapy & Hearing Care Centre",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grace Multi-Therapy & Hearing Care Centre | Sholinganallur, Chennai",
    description:
      "Speech Therapy, Occupational Therapy, Behavioural Therapy, Special Education, Physiotherapy, Early Intervention, and Hearing Care in Sholinganallur, Chennai.",
    images: ["/images/grace-logo.jpg"],
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getOrganizationAndLocalBusinessSchema();

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-warm-white text-charcoal-800 antialiased selection:bg-gold-200 selection:text-navy-950">
        <Navbar />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <Footer />
        <QuickContactBar />
      </body>
    </html>
  );
}
