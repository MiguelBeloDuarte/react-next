import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Relogio from "@/components/Relogio/Relogio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "React & Next.js | DIW 26/27",
  description:
    "Labs 9 e 10 de Desenvolvimento de Interfaces Web: app em React e Next.js",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  //
  // A. Variáveis
  const data = new Date();

  //
  // G. Renderização
  return (
    <html
      lang="pt"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col items-center justify-start gap-6 p-6 md:p-12">
        <Header />

        {/* cada página é renderizada aqui, no lugar de children */}
        <main className="w-full max-w-4xl min-h-[70vh] bg-white p-6 md:p-8 rounded-2xl shadow-sm">
          {children}
        </main>

        <footer className="flex flex-col items-center gap-1 text-sm text-slate-500">
          <Relogio />
          <span>DIW, {data.getFullYear()} — Miguel Duarte</span>
        </footer>
      </body>
    </html>
  );
}
