import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./creative.css";
import "./showcase.css";
import "./github-activity.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { themeInitializer } from "../lib/theme";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = 'https://ashish-codes.web.app';

const PROFILE_TITLE = 'Ashish Kumar | Full-Stack Developer';
const PROFILE_DESCRIPTION =
  'Ashish Kumar is a full-stack developer from Chandigarh building web applications with React, Next.js, Node.js, MongoDB, and PostgreSQL.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: PROFILE_TITLE,
  description: PROFILE_DESCRIPTION,
  keywords: [
    'Ashish Kumar',
    'Ashish Full Stack Developer',
    'Full Stack Developer Chandigarh',
    'MERN Stack Developer',
    'Next.js Developer Portfolio',
    'React Developer India',
    'Node.js Developer',
    'Web Developer Portfolio India',
    'ChatSpark',
    'UrbanMart',
    'StudyHub',
  ],
  robots: 'index, follow',
  alternates: {
    canonical: SITE_URL,
  },
  verification: {
    google: 'R3MPwDbeKhFvFw0Mdu_ya7In-9zJcKxQSrt478Vyu8k',
  },
  icons: {
    icon: '/favicon.png',
  },

  // ── Open Graph (LinkedIn, Facebook, WhatsApp, Slack) ──
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Ashish Kumar — Portfolio',
    title: PROFILE_TITLE,
    description: PROFILE_DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ashish Kumar — Full-Stack Developer Portfolio',
      },
    ],
  },

  // ── Twitter / X Card ──
  twitter: {
    card: 'summary_large_image',
    site: '@iam_ashish_dev',
    creator: '@iam_ashish_dev',
    title: PROFILE_TITLE,
    description: PROFILE_DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitializer }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <a href="#main-content" className="site-skip-link">Skip to content</a>
        <div id="top" tabIndex={-1} aria-label="Top of page" className="absolute top-0" />
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
