import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import portfolioData from "../../data/portfolio.json";
import { PortfolioData } from "../../types/portfolio";
import Footer from "../../components/Footer";

const data: PortfolioData = portfolioData as PortfolioData;

export const metadata: Metadata = {
  title: "Privacy policy",
  alternates: { canonical: "/privacy" },
};

const linkClass = "text-accent underline underline-offset-2 hover:text-white";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <Link href="/" className="text-xl font-extrabold text-white">
            <span className="text-accent">M</span>uhammad<span className="text-accent">S</span>ami
            <span className="text-accent">.</span>
          </Link>
          <Link href="/" className="btn-secondary px-4 py-2 text-xs">
            <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="max-w-[700px] mx-auto px-6 py-16 leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-1">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Privacy policy</h1>
        <p className="text-slate-400 text-sm">Last updated: 29 December 2026</p>

        <p>
          I use a private automation, registered with Google under the name &quot;Make&quot;, to send and follow up on
          my own business emails. It runs on the automation platform Make.com. I am its only user, and nobody else can
          sign in to it. This page explains what data it uses.
        </p>

        <h2>Google data</h2>
        <p>The automation connects to my own Gmail account and my own Google Sheets. It uses that access to:</p>
        <ul>
          <li>send emails from my address</li>
          <li>
            check whether someone has replied to an email I sent, so that I do not send a follow-up they do not need
          </li>
          <li>keep a list of the companies I have contacted</li>
        </ul>
        <p>
          I do not sell data from my Google account, use it for advertising, or send the contents of my Gmail to any AI
          service. Its use follows the{" "}
          <a href="https://developers.google.com/terms/api-services-user-data-policy" className={linkClass}>
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>

        <h2>If I have contacted you</h2>
        <p>
          I write to business owners about AI automation and software work. For that I keep your name, job title,
          company, work email address or LinkedIn profile link, and the messages between us. I find these details
          through GetProspect, a business contact directory, and I read your company&apos;s public website.
        </p>
        <p>
          My legal basis is legitimate interest in offering a relevant business service. An AI service, Google Gemini,
          helps me draft messages from the text of your company&apos;s website. I do not send it your name or email
          address from my contact list. Google may use the website text it receives to improve its services.
        </p>

        <h2>Who processes the data</h2>
        <p>
          Make.com runs the automation, Google provides the email, spreadsheet and AI services, and GetProspect provides
          business contact details. I do not pass your details to anyone else.
        </p>

        <h2>Your choices</h2>
        <p>
          Reply &quot;no thanks&quot; to any email and I will not write again. You can also ask me what I hold about you,
          ask me to correct it, or ask me to delete it. When I delete your details I keep only your company&apos;s web
          address, so that I do not contact you again by mistake. If you are in the UK or the EU, you can also complain
          to your data protection authority.
        </p>

        <h2>Contact</h2>
        <p>
          Muhammad Sami, Karachi, Pakistan
          <br />
          <a href="mailto:muhammadsami.aidev@gmail.com" className={linkClass}>
            muhammadsami.aidev@gmail.com
          </a>
        </p>
      </main>

      <Footer copyright={data.footer.copyright} />
    </div>
  );
}
