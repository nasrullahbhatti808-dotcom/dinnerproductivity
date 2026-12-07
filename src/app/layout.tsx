import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dinnerproductivity.com"),
  title: {
    default: "Dinner Productivity | Make Weeknight Dinners Easier",
    template: "%s | Dinner Productivity",
  },
  description:
    "Practical ideas for planning dinner, building smoother evening routines, and making weeknight meals feel more manageable.",
  openGraph: {
    type: "website",
    url: "https://dinnerproductivity.com",
    siteName: "Dinner Productivity",
    title: "Dinner Productivity",
    description: "Simple systems for calmer, more productive dinner routines.",
  },
};

const nav = [
  ["Home", "/"],
  ["About Us", "/about-us"],
  ["Productivity Recipes", "/productivity-recipes"],
  ["Blog", "/blog"],
  ["Contact Us", "/contact-us"],
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link className="brand" href="/" aria-label="Dinner Productivity home">
              <span className="brand-mark">DP</span>
              <span>Dinner<span className="brand-light">Productivity</span></span>
            </Link>
            <nav aria-label="Main navigation">
              {nav.map(([label, href]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <div>
              <Link className="brand footer-brand" href="/">
                <span className="brand-mark">DP</span>
                <span>Dinner<span className="brand-light">Productivity</span></span>
              </Link>
              <p>Small systems. Easier evenings. More time for what matters.</p>
            </div>
            <div className="footer-links">
              <Link href="/about-us">About Us</Link>
              <Link href="/productivity-recipes">Productivity Recipes</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contact-us">Contact Us</Link>
              <Link href="/write-for-us">Write for Us</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </div>
            <small>© {new Date().getFullYear()} Dinner Productivity. All rights reserved.</small>
          </div>
        </footer>
      </body>
    </html>
  );
}
