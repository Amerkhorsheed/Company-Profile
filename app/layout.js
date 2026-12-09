import { Geist, Sora } from "next/font/google";
import SiteFooter from "../src/components/SiteFooter/SiteFooter.jsx";
import SiteHeader from "../src/components/SiteHeader/SiteHeader.jsx";
import JsonLd from "../src/components/JsonLd/JsonLd.jsx";
import { site } from "../src/content/site.js";
import organizationSchema from "../src/lib/seo/organizationSchema.js";
import "../src/styles/tokens.css";
import "../src/styles/reset.css";
import "../src/styles/typography.css";
import "../src/styles/layout.css";
import "../src/styles/motion.css";
import styles from "./layout.module.css";

const sora = Sora({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-sora", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Connected technology`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { siteName: site.name, type: "website", locale: "en_US" },
};

export const viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sora.variable} ${geist.variable}`}>
      <body>
        <a className={styles.skipLink} href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className={styles.main}>
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={organizationSchema()} />
      </body>
    </html>
  );
}
