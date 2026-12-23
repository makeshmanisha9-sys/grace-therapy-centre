import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import { FAQ_DATA } from "@/lib/faq";
import { getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";
import FaqClient from "./FaqClient";

export const metadata: Metadata = {
  title: `Frequently Asked Questions | ${BRAND.name}`,
  description:
    "Answers to common questions about speech therapy in Sholinganallur, occupational therapy, sensory integration, early intervention, hearing tests in Chennai, behavioural therapy, and booking appointments at Grace Multi-Therapy & Hearing Care Centre.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: `Frequently Asked Questions | ${BRAND.name}`,
    description:
      "Clear answers on speech therapy, occupational therapy, hearing care, early intervention, and appointment booking in Sholinganallur, Chennai.",
    url: "/faq",
    type: "website",
  },
};

export default function FaqPage() {
  const faqSchema = getFaqSchema(FAQ_DATA);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <FaqClient />
    </>
  );
}
