import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "OpenMind — Problem-first technical delivery partner",
    template: "%s | OpenMind",
  },
  description:
    "OpenMind is a technical problem-solving studio delivering AI/ML, data science & analytics, web development and DevOps with written scope, tested architecture and clean handoff.",
  openGraph: {
    type: "website",
    siteName: "OpenMind",
    title: "OpenMind — Problem-first technical delivery partner",
    description:
      "Scoped, tested, handed-off delivery across AI/ML, data, web and DevOps.",
  },
  icons: {
    icon: "data:image/svg+xml," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0F172A"/><path d="M10 22v-4.2a6.4 6.4 0 1 1 10.4-5l3.1 3.1-3.1 1.1V22" fill="none" stroke="#F8FAFC" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21" cy="10.5" r="2.1" fill="#818CF8"/></svg>`
    ),
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Sets the theme class before first paint to avoid a flash of the wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("openmind-theme");if(t==="dark"||t==="light"){document.documentElement.classList.toggle("dark",t==="dark");return}}catch(e){}document.documentElement.classList.remove("dark")})();`,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
