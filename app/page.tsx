import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Story from "@/components/Story";
import WhyCreation from "@/components/WhyCreation";
import WorkshopIncludes from "@/components/WorkshopIncludes";
import Gallery from "@/components/Gallery";
import BrandLogoSection from "@/components/BrandLogoSection";
import HowItWorks from "@/components/HowItWorks";
import Details from "@/components/Details";
import Invitation from "@/components/Invitation";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Story />
        <WhyCreation />
        <WorkshopIncludes />
        <Gallery />
        <BrandLogoSection />
        <HowItWorks />
        <Details />
        <Invitation />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
