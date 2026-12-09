import "../styles.css";

export const metadata = {
  title: "Techno Solutions | Connected technology",
  description:
    "Techno Solutions brings software, cybersecurity, energy, smart systems, and design together in one integrated team.",
  icons: { icon: { url: "/assets/favicon.svg", type: "image/svg+xml" } },
};

export const viewport = {
  themeColor: "#030506",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
