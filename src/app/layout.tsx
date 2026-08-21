import type { Metadata } from "next";
import { ShellLayout } from "@/components/layout/ShellLayout";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoPatch AI - Autonomous Self-Healing Software System",
  description: "AI-Driven Patch Synthesis and Autonomous Software Recovery",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 min-h-screen">
        <ShellLayout>{children}</ShellLayout>
      </body>
    </html>
  );
}
