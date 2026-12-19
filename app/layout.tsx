import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abhijeet Kumar Singh — AI/ML Engineer",
  description: "Portfolio of Abhijeet Kumar Singh, AI/ML and Generative AI developer.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Abhijeet Kumar Singh — AI/ML Engineer",
    description: "Building intelligent applications with AI, machine learning and software engineering.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
