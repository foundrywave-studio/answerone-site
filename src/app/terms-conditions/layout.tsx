import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | AnswerOne",
  description: "Read the terms and conditions for AnswerOne's professional telephone answering and virtual receptionist services.",
  alternates: {
    canonical: "https://answerone.net/terms-conditions",
  },
  openGraph: {
    title: "Terms & Conditions | AnswerOne",
    description: "Read the terms and conditions for AnswerOne's professional telephone answering and virtual receptionist services.",
    type: "website",
    images: [
      {
        url: "https://answerone.net/images/og-image-v2.jpg",
        width: 1200,
        height: 630,
        alt: "AnswerOne - Professional Answering Service",
      },
    ],
  },
};

export default function TermsConditionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
