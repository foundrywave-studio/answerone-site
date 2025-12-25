import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://answerone.net/features",
  },
};

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
