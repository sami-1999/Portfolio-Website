import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import portfolioData from "../data/portfolio.json";
import { PortfolioData } from "../types/portfolio";

const data: PortfolioData = portfolioData as PortfolioData;

const SITE_URL = "https://muhammadsamidev.vercel.app";
const SITE_TITLE = `Muhammad Sami | ${data.personalInfo.title}`;
const SITE_DESCRIPTION =
  "AI Software Engineer building production systems with Laravel and Next.js, with MCP servers, voice agents and LLM automation built in.";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Muhammad Sami"
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Muhammad Sami",
    "AI Software Engineer",
    "AI Engineer",
    "Model Context Protocol",
    "MCP",
    "LLM Integration",
    "AI Voice Agents",
    "OpenAI",
    "AI Automation",
    "Full-Stack Developer",
    "Laravel Developer",
    "PHP Developer",
    "React Developer",
    "Next.js Developer",
    "API Developer",
    "CRM Development",
    "ERP Development",
    "RESTful APIs",
    "JavaScript",
    "TypeScript",
    "MySQL",
    "PostgreSQL",
    "Docker",
    "Git",
    "Freelancer",
    "Pakistan",
    "Karachi",
    "Web Development",
    "Backend Development",
    "Frontend Development"
  ],
  authors: [{ name: "Muhammad Sami" }],
  creator: "Muhammad Sami",
  publisher: "Muhammad Sami",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Muhammad Sami Portfolio",
    images: [
      {
        url: "/avatar-main.png",
        width: 1200,
        height: 630,
        alt: `Muhammad Sami - ${data.personalInfo.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/avatar-main.png"],
    creator: "@muhammad_sami_dev",
  },
  verification: {
    google: "google-site-verification-code",
  },
  alternates: {
    canonical: SITE_URL,
  },
  category: "Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/avatar-main.png" />
        <meta name="theme-color" content="#141414" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": data.personalInfo.profileName,
              "jobTitle": data.personalInfo.title,
              "description": SITE_DESCRIPTION,
              "url": SITE_URL,
              "image": `${SITE_URL}${data.personalInfo.avatar}`,
              "email": data.personalInfo.email,
              "telephone": data.personalInfo.phone,
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Karachi",
                "addressCountry": "Pakistan"
              },
              "sameAs": [
                data.personalInfo.github,
                data.personalInfo.linkedin,
                data.personalInfo.fiverr,
                data.personalInfo.upwork
              ],
              "knowsAbout": [
                "PHP",
                "Laravel",
                "JavaScript",
                "TypeScript",
                "React.js",
                "Next.js",
                "MySQL",
                "PostgreSQL",
                "RESTful APIs",
                "CRM Development",
                "ERP Development",
                "Web Development",
                "Full-Stack Development",
                "Model Context Protocol (MCP)",
                "Large Language Models",
                "AI Voice Agents",
                "OpenAI API",
                "Workflow Automation"
              ],
              "hasOccupation": {
                "@type": "Occupation",
                "name": data.personalInfo.title,
                "occupationLocation": {
                  "@type": "City",
                  "name": "Karachi, Pakistan"
                }
              }
            })
          }}
        />

        {/* Additional SEO Tags */}
        <meta property="og:site_name" content="Muhammad Sami Portfolio" />
        <meta name="author" content="Muhammad Sami" />
        <meta name="copyright" content="© 2026 Muhammad Sami. All rights reserved." />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="distribution" content="web" />
        <meta name="rating" content="general" />

        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${inter.variable} ${manrope.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
