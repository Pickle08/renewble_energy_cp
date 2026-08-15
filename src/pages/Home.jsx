// src/pages/Home.jsx
import Hero from "../components/sections/Hero";
import AboutSection from "../components/sections/AboutSection";
import PartnerLogos from "../components/sections/PartnerLogos";
import ImageGallery from "../components/sections/ImageGallery";
import ServicesGrid from "../components/sections/ServicesGrid";
import ValuesSection from "../components/sections/ValuesSection";
import ImpactStats from "../components/sections/ImpactStats";
import FeaturedProjects from "../components/sections/FeaturedProjects";
import Testimonials from "../components/sections/Testimonials";
import CTASection from "../components/sections/CTASection";

export default function Home() {
    return (
        <>
            <Hero />
            <AboutSection />
            <PartnerLogos />
            <ImageGallery />
            <ServicesGrid />
            <ValuesSection />
            <ImpactStats />
            <FeaturedProjects />
            <Testimonials />
            <CTASection />
        </>
    );
}
