import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import NavbarKopi from './components/NavbarKopi';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
});

export const metadata = {
  title: 'KopiKampus & UKM GearHub — Modul 4 Praktikum Web Next.js 16',
  description:
    'Data Fetching & Route Handlers API di Next.js 16: KopiKampus (In-Lab) dan Inventaris Perlengkapan UKM UNPAS (Tugas Terstruktur).',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#FAF7F2] text-stone-900 selection:bg-amber-200 selection:text-stone-900">
        <NavbarKopi />
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">{children}</main>
        <footer className="border-t border-stone-200/80 bg-white/70 py-6 text-center text-xs text-stone-500">
          <p className="font-semibold text-stone-700">
            KopiKampus &amp; UKM GearHub • Praktikum Web Modul 4 (Data Fetching &amp; Route Handlers)
          </p>
          <p className="mt-1 text-stone-400">
            Billy Wicaksono (243040090) • Kelas C • Teknik Informatika UNPAS
          </p>
        </footer>
      </body>
    </html>
  );
}
