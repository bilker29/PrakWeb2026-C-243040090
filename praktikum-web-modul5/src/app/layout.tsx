import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "TaskFlow Mahasiswa | Next.js + Prisma + Supabase",
  description:
    "Aplikasi Manajemen Tugas Kuliah (CRUD) dengan Next.js App Router, Prisma ORM, dan Supabase PostgreSQL — Modul 5 Praktikum Web.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body
        className={`${jakarta.className} min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-indigo-500/30 selection:text-indigo-200`}
      >
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-indigo-600/15 blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-[320px] w-[420px] rounded-full bg-emerald-500/10 blur-[120px]" />
        </div>
        {children}
      </body>
    </html>
  );
}
