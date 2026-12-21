import type { Metadata } from "next";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/barlow-condensed/800-italic.css";
import "@fontsource/anton/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "./globals.css";
import { Header, Footer } from "@/components/shell";
import { SiteMotion } from "@/components/site-motion";

export const metadata: Metadata = {
  title: {
    default: "S&S Transportation Services | Sterlyn & Sons",
    template: "%s | S&S Transportation",
  },
  description:
    "Sterlyn & Sons Transport Ltd. — general goods transport, building materials and Tobago deliveries in Trinidad and Tobago.",
  robots: { index: false, follow: false },
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <SiteMotion />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
