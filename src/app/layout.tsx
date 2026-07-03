import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mike Ramírez — Creative Director · Builder · Digital Architect",
  description: "I build brands, software, websites, and digital systems. Founder of MAYXZ. Creative Director.",
  openGraph: {
    title: "Mike Ramírez — Creative Director · Builder",
    description: "Enter the world.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#020206",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="cursor-none">
      <body className="noise bg-void text-bone antialiased">
        {children}
      </body>
    </html>
  );
}
