import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Bernacle: Enterprise AI Solutions and Workflow Automation",
  description: "Bernacle builds intelligent, custom-fit digital solutions to solve unique business challenges. We specialize in tailored AI systems, data pipelines, and workflow automation that drive growth.",
  alternates: {
    canonical: "https://bernacle.com/",
  },
  openGraph: {
    type: "website",
    url: "https://bernacle.com/",
    title: "Bernacle: Enterprise AI Solutions and Workflow Automation",
    description: "Bernacle builds intelligent, custom-fit digital solutions to solve unique business challenges. We specialize in tailored AI systems, data pipelines, and workflow automation that drive growth.",
    images: [
      {
        url: "https://bernacle.com/og-image.png",
      }
    ],
    siteName: "Bernacle",
  },
  twitter: {
    card: "summary_large_image",
    site: "@bernacle",
    title: "Bernacle: Enterprise AI Solutions and Workflow Automation",
    description: "Bernacle builds intelligent, custom-fit digital solutions to solve unique business challenges. We specialize in tailored AI systems, data pipelines, and workflow automation that drive growth.",
    images: ["https://bernacle.com/og-image.png"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}


