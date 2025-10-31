import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QA Automation SaaS",
  description: "AI-powered quality assurance for customer interactions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}
