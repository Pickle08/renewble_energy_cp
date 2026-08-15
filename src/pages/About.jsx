// src/pages/About.jsx
import SectionLabel from "../components/ui/SectionLabel";
import ValuesSection from "../components/sections/ValuesSection";
import ImpactStats from "../components/sections/ImpactStats";
import CTASection from "../components/sections/CTASection";

export default function About() {
    return (
        <>
            <section className="bg-white px-5 pb-16 pt-36 md:px-10 md:pt-48">
                <div className="mx-auto max-w-huge">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-8">
                        <div className="flex flex-col gap-6 md:col-span-5">
                            <SectionLabel label="About Us" />
                            <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-[-2px] text-ink md:text-[4.5rem]">
                                Building A Better Future For The Energy
                                Industry.
                            </h1>
                            <p className="max-w-xl font-sans text-lg leading-relaxed text-ink/88">
                                We are a renewable energy company dedicated to
                                clean, sustainable power — engineering,
                                research, and implementation of projects that
                                reduce carbon footprint and drive the energy
                                transition.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <ValuesSection />
            <ImpactStats />
            <CTASection />
        </>
    );
}
