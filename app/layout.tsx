import type { Metadata } from "next";
import "./globals.css";
import { developerProfile } from "@/data/profile";

export const metadata: Metadata = {
  title: `${developerProfile.fullName} — ${developerProfile.title} | ${developerProfile.specialization}`,
  description: developerProfile.summary,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#09090B] text-[#FAFAFA] antialiased">
        {children}
      </body>
    </html>
  );
}
