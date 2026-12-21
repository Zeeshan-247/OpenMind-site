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
    icon: "/logo-openmind-mark.png",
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
