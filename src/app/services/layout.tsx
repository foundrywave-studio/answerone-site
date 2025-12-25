import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://answerone.net/services",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
