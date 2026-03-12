import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AdvisorAI — Your 24/7 Academic Advisor",
  description:
    "AI-powered academic advising that helps students choose the right courses, stay on track for graduation, and avoid missed deadlines."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}

