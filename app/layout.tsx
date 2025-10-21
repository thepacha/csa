import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sootio - AI Voice Transcription",
  description: "Record and transcribe your voice with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
