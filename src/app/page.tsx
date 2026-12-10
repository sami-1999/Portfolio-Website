import portfolioData from "../data/portfolio.json";
import { PortfolioData } from "../types/portfolio";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import Skills from "../components/Skills";
import Education from "../components/Education";
import GitHubContributions from "../components/GitHubContributions";
import HireMe from "../components/HireMe";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

const data: PortfolioData = portfolioData as PortfolioData;

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-accent text-white px-4 py-2 rounded-md z-50">
        Skip to main content
      </a>

      <Navbar navigation={data.navigation} />
      <Hero hero={data.hero} stats={data.professionalSummary.stats} />

      <main id="main">
        <About about={data.about} avatar={data.personalInfo.avatar} profileName={data.personalInfo.profileName} />
        <Services services={data.services} />
        <Portfolio projects={data.projects} />
        <Skills skills={data.skills} />
        <Education education={data.education} certifications={data.certifications} />
        <section className="py-12">
          <div className="max-w-6xl mx-auto px-6">
            <GitHubContributions username={data.personalInfo.githubUsername} />
          </div>
        </section>
        <HireMe hireMe={data.hireMe} />
      </main>

      <Contact contact={data.contact} personalInfo={data.personalInfo} />
      <Footer copyright={data.footer.copyright} />
      <WhatsAppButton />
    </div>
  );
}
