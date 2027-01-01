import type { Metadata } from "next";
import { IBM_Plex_Mono, Schibsted_Grotesk } from "next/font/google";
import { email, links } from "@/data/contact";
import "./globals.css";

const grotesk = Schibsted_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: "400" });

const title = "Liam Mo | Things I've built";
const description =
  "Games, web apps, client work and systems programming by Liam Mo, a fullstack developer in Calgary.";

export const metadata: Metadata = {
  metadataBase: new URL("https://liamthemo.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Liam Mo", title, description },
  twitter: { card: "summary_large_image", title, description },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Liam Mo",
  url: "https://liamthemo.com",
  jobTitle: "Fullstack Developer",
  sameAs: links.filter((link) => link.href.startsWith("https")).map((link) => link.href),
};

function ContactLinks({ className }: { className: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 ${className}`}>
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-accent hover:underline">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${grotesk.variable} ${plexMono.variable} antialiased`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <header className="flex flex-wrap items-center justify-between gap-x-6 py-4">
            <span className="text-xl font-extrabold tracking-tight">Liam Mo</span>
            <nav aria-label="Contact">
              <ContactLinks className="font-bold" />
            </nav>
          </header>
          <main id="main-content">{children}</main>
          <footer className="mt-24 border-t-2 border-ink py-16">
            <p className="text-2xl">Want something built?</p>
            <a href={`mailto:${email}`} className="mt-2 inline-block text-[clamp(1.6rem,6vw,4.5rem)] font-extrabold tracking-tight break-all text-accent hover:text-ink">
              {email}
            </a>
            <ContactLinks className="mt-8" />
          </footer>
        </div>
      </body>
    </html>
  );
}
