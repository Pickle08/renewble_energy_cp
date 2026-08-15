// src/pages/ServiceDetail.jsx
import { useParams, NavLink, Navigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SectionLabel from "../components/ui/SectionLabel";
import Button from "../components/ui/Button";
import CTASection from "../components/sections/CTASection";
import { services } from "../data/content";

export default function ServiceDetail() {
    const { slug } = useParams();
    const service = services.find((s) => s.slug === slug);

    if (!service) {
        return <Navigate to="/services" replace />;
    }

    return (
        <article className="bg-white">
            <section className="relative overflow-hidden bg-primary-dark">
                <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-deeper/80 via-primary-deeper/20 to-transparent" />
                <div className="relative z-10 flex min-h-[24rem] flex-col justify-end px-5 pb-12 pt-40 md:min-h-[30rem] md:px-10">
                    <SectionLabel dark label="Our Services" />
                    <h1 className="mt-4 max-w-3xl font-heading text-3xl font-medium leading-[1.15] tracking-[-2px] text-white md:text-[3.5rem]">
                        {service.title}
                    </h1>
                </div>
            </section>

            <section className="px-5 py-16 md:px-10 md:py-24">
                <div className="mx-auto max-w-2xl">
                    <NavLink
                        to="/services"
                        className="group inline-flex items-center gap-2 font-sans text-sm font-medium text-primary transition-colors hover:text-primary-dark">
                        <ArrowLeft
                            size={15}
                            className="transition-transform duration-300 group-hover:-translate-x-1"
                        />
                        Back to Services
                    </NavLink>

                    <p className="mt-8 font-sans text-lg leading-relaxed text-ink/88">
                        {service.content}
                    </p>

                    <div className="mt-10 border-t border-ink/8 pt-8">
                        <Button to="/contact">Get Started</Button>
                    </div>
                </div>
            </section>

            <CTASection />
        </article>
    );
}
