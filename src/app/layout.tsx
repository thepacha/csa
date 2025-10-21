import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sootio",
  description: "AI-powered transcription and analysis platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
