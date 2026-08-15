import { useState } from "react";
import SectionLabel from "../ui/SectionLabel";
import { featuredProjects } from "../../data/content";

export default function FeaturedProjects() {
    const [index, setIndex] = useState(0);

    const goTo = (i) =>
        setIndex((i + featuredProjects.length) % featuredProjects.length);

    return (
        <section className="overflow-hidden bg-white px-5 pb-24 pt-20 md:px-10 md:pt-20">
            <div className="mx-auto max-w-huge">
                {/* divider */}
                <div className="h-px w-full bg-ink/8" />

                <div className="pt-12 pb-10">
                    <div className="flex flex-col items-center text-center">
                        <SectionLabel label="Featured Projects" />
                        <h2 className="mt-8 max-w-4xl font-heading text-3xl font-medium leading-[1.2] tracking-[-2px] text-ink md:text-[3.5rem]">
                            Real-World Projects Driving Sustainable
                            Transformation
                        </h2>
                    </div>
                </div>

                {/* Slider */}
                <div className="relative">
                    <div className="mx-auto w-[90%] overflow-hidden">
                        <div
                            className="flex transition-transform duration-500 ease-ecovista"
                            style={{
                                transform: `translateX(-${index * 100}%)`,
                            }}>
                            {featuredProjects.map((project, i) => (
                                <div
                                    key={`${project.title}-${i}`}
                                    className="w-full flex-none">
                                    <div className="relative aspect-video w-full overflow-hidden rounded-[12px]">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="absolute inset-0 h-full w-full object-cover"
                                        />

                                        {/* Glass title card (template: slide-title-wrapper.absolute) */}
                                        <div className="absolute bottom-4 left-4 z-10 w-[60%] max-w-lg rounded-[12px] border border-white/8 bg-ink/16 p-7 backdrop-blur-[50px]">
                                            <h3 className="font-heading text-lg font-semibold leading-tight text-white md:text-xl">
                                                {project.title}
                                            </h3>
                                            <p className="mt-3 font-sans text-sm leading-relaxed text-white/76">
                                                {project.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Arrows — template: icon-button-left/right */}
                    <div className="pointer-events-none absolute -top-12 right-[5%] z-10 hidden items-center gap-4 md:flex">
                        <button
                            type="button"
                            onClick={() => goTo(index - 1)}
                            aria-label="Previous project"
                            className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-ink/12 text-ink transition-all duration-300 ease-ecovista hover:bg-ink hover:text-white">
                            <ArrowIcon flip />
                        </button>
                        <button
                            type="button"
                            onClick={() => goTo(index + 1)}
                            aria-label="Next project"
                            className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-ink/12 text-ink transition-all duration-300 ease-ecovista hover:bg-ink hover:text-white">
                            <ArrowIcon />
                        </button>
                    </div>
                </div>

                {/* Dots */}
                <div className="mt-10 flex justify-center gap-2">
                    {featuredProjects.map((_, i) => (
                        <button
                            key={i}
                            type="button"
                            aria-label={`Go to project ${i + 1}`}
                            onClick={() => goTo(i)}
                            className={`h-2 rounded-pill transition-all duration-500 ease-ecovista ${
                                i === index
                                    ? "w-8 bg-primary"
                                    : "w-2 bg-ink/20 hover:bg-ink/40"
                            }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ArrowIcon({ flip = false }) {
    return (
        <svg
            viewBox="0 0 20 21"
            fill="currentColor"
            className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 ${
                flip ? "rotate-180 group-hover:-translate-x-0.5" : ""
            }`}>
            <polygon points="16.172 9 10.101 2.929 11.515 1.515 20 10 19.293 10.707 11.515 18.485 10.101 17.071 16.172 11 0 11 0 9" />
        </svg>
    );
}
