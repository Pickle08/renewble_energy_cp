import { useState } from "react";
import { NavLink } from "react-router-dom";
import SectionLabel from "../ui/SectionLabel";
import Button from "../ui/Button";
import ArrowRight from "../ui/ArrowRight";
import { services } from "../../data/content";

export default function ServicesGrid() {
    const [activeIndex, setActiveIndex] = useState(0);
    const active = services[activeIndex];

    return (
        <section className="bg-primary-dark px-5 py-20 md:px-10 md:py-20">
            <div className="mx-auto max-w-huge">
                {/* Headline */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-8">
                    <div className="flex flex-col gap-4 md:col-span-4">
                        <SectionLabel dark label="services" />
                        <h2 className="font-heading text-3xl font-medium leading-[1.2] tracking-[-2px] text-white md:text-[3.5rem]">
                            We offer practical, research-based solutions to
                            build a stronger energy future.
                        </h2>
                    </div>
                </div>

                <div className="pt-24">
                    <div className="flex flex-col gap-16 lg:flex-row lg:items-end lg:justify-between">
                        {/* Tab menu kiri */}
                        <div className="flex w-full flex-col gap-4 lg:w-1/4 lg:mr-28">
                            {services.map((service, index) => {
                                const isActive = index === activeIndex;
                                return (
                                    <button
                                        key={service.slug}
                                        type="button"
                                        onClick={() => setActiveIndex(index)}
                                        className={`group flex w-full items-center gap-3 py-2 text-left transition-all duration-[0.6s] ease-ecovista ${
                                            isActive
                                                ? "rounded-pill bg-white/[0.04] pl-4 text-white"
                                                : "rounded-pill bg-transparent text-white/76 hover:text-white"
                                        }`}>
                                        <ArrowRight
                                            className={`h-4 w-4 text-primary-light transition-all duration-[0.6s] ${
                                                isActive
                                                    ? "opacity-100"
                                                    : "opacity-0 group-hover:opacity-60"
                                            }`}
                                        />
                                        <span className="font-sans text-base font-semibold">
                                            {service.title}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Pane kanan */}
                        <div className="w-full flex-1">
                            <div
                                key={active.slug}
                                className="grid grid-cols-1 gap-12 md:grid-cols-2">
                                <NavLink
                                    to={`/services/${active.slug}`}
                                    className="block aspect-[2/3] max-h-[60vh] overflow-hidden rounded-card">
                                    <img
                                        src={active.image}
                                        alt={active.title}
                                        className="h-full w-full object-cover transition-transform duration-700 ease-ecovista hover:scale-105"
                                    />
                                </NavLink>

                                <div className="flex flex-col justify-between gap-8">
                                    <div>
                                        <h3 className="font-heading text-3xl font-medium leading-[1.3] text-white md:text-[2.5rem]">
                                            {active.title}
                                        </h3>
                                        <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-white/88">
                                            {active.summary}
                                        </p>
                                    </div>
                                    <Button
                                        to={`/services/${active.slug}`}
                                        className="w-fit">
                                        View Details
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom row */}
                <div className="pt-24">
                    <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-8">
                        <div className="md:col-span-5">
                            <p className="max-w-2xl font-sans text-base text-white">
                                Find detailed information about every energy
                                service we provide and{" "}
                                <span className="text-white/76">
                                    get the solution you deserve.
                                </span>
                            </p>
                        </div>
                        <div className="flex md:col-span-3 md:justify-end">
                            <Button variant="naked" to="/services">
                                Discover Service
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
