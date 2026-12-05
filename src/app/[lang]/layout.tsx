import type { Metadata } from "next";
import { Figtree, Fraunces } from "next/font/google";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { getText, isLocale, locales } from "@/content/cafe";
import "../globals.css";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

async function locale() {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

export async function generateMetadata(): Promise<Metadata> {
  const l = await locale();
  const t = getText(l);
  return {
    title: t.meta.title,
    description: t.meta.description,
    // A concept site for a business that doesn't exist: never listed by search engines.
    robots: { index: false, follow: false },
    alternates: { languages: { en: "/", es: "/es" } },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <html lang={await locale()} className={`${fraunces.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}
