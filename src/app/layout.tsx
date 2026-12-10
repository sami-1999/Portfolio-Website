import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import portfolioData from "../data/portfolio.json";
import { PortfolioData } from "../types/portfolio";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "../lib/site";

const data: PortfolioData = portfolioData as PortfolioData;
const { personalInfo } = data;

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#141414",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: `${SITE_NAME} Portfolio`,
  keywords: [
    "Muhammad Sami",
    "AI Software Engineer",
    "AI Engineer",
    "Model Context Protocol",
    "MCP Server Developer",
    "RAG",
    "Retrieval-Augmented Generation",
    "LLM Integration",
    "AI Voice Agents",
    "AI Automation",
    "OpenAI API",
    "Laravel Developer",
    "Next.js Developer",
    "Full-Stack Developer",
    "ERP Development",
    "CRM Development",
    "Supabase",
    "PostgreSQL",
    "Freelance Developer Pakistan",
    "Karachi",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // og:image / twitter:image come from app/opengraph-image.tsx (1200×630).
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: `${SITE_NAME} Portfolio`,
    firstName: "Muhammad",
    lastName: "Sami",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    apple: personalInfo.avatar,
  },
  category: "Technology",
};

const sameAs = [personalInfo.github, personalInfo.linkedin, personalInfo.fiverr, personalInfo.upwork].filter(Boolean);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      jobTitle: personalInfo.title,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      image: `${SITE_URL}${personalInfo.avatar}`,
      email: `mailto:${personalInfo.email}`,
      telephone: personalInfo.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Karachi",
        addressCountry: "PK",
      },
      sameAs,
      knowsAbout: [
        "Model Context Protocol (MCP)",
        "Retrieval-Augmented Generation (RAG)",
        "Large Language Models",
        "AI Voice Agents",
        "OpenAI API",
        "Workflow Automation",
        "Laravel",
        "PHP",
        "Next.js",
        "React",
        "TypeScript",
        "MySQL",
        "PostgreSQL",
        "Supabase",
        "Redis",
        "REST APIs",
        "ERP Development",
        "CRM Development",
      ],
      hasOccupation: {
        "@type": "Occupation",
        name: personalInfo.title,
        occupationLocation: { "@type": "City", name: "Karachi, Pakistan" },
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${SITE_NAME} Portfolio`,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: SITE_TITLE,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
