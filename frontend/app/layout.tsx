import type { Metadata } from "next";
import "./globals.css";
import { AppNav } from "@/components/navigation/AppNav";

export const metadata: Metadata = {
  title: "ScentWise",
  description: "Discover fragrances with AI-assisted guidance.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-base-background text-base-foreground">
        <AppNav />
        <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-section sm:px-6 lg:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}
