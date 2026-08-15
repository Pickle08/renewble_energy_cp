import { useCallback, useEffect, useRef, useState } from "react";
import SectionLabel from "../ui/SectionLabel";
import Logo from "../ui/Logo";
import { testimonials } from "../../data/content";

const AUTOPLAY_MS = 5000;
const GAP_PX = 16;

export default function Testimonials() {
    const trackRef = useRef(null);
    const timer = useRef(null);
    const [index, setIndex] = useState(0);

    const cardWidth = () => {
        const el = trackRef.current;
        if (!el) return 0;
        const card = el.firstElementChild;
        return card ? card.getBoundingClientRect().width + GAP_PX : el.clientWidth;
    };

    const scrollToIndex = useCallback((i) => {
        const el = trackRef.current;
        if (!el) return;
        const clamped = Math.max(0, Math.min(i, testimonials.length - 1));
        el.scrollTo({ left: clamped * cardWidth(), behavior: "smooth" });
        setIndex(clamped);
    }, []);

    const resetTimer = useCallback(() => {
        if (timer.current) clearInterval(timer.current);
        timer.current = setInterval(() => {
            const el = trackRef.current;
            if (!el) return;
            const next = Math.round(el.scrollLeft / cardWidth()) + 1;
            scrollToIndex(next >= testimonials.length ? 0 : next);
        }, AUTOPLAY_MS);
    }, [scrollToIndex]);

    useEffect(() => {
        resetTimer();
        return () => clearInterval(timer.current);
    }, [resetTimer]);

    const handleScroll = () => {
        const el = trackRef.current;
        if (!el) return;
        setIndex(Math.round(el.scrollLeft / cardWidth()));
    };

    return (
        <section className="bg-white px-5 py-16 md:px-10 md:py-20">
            <div className="mx-auto max-w-huge">
                {/* Header: label kiri, heading + panah kanan */}
                <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-8">
                    <div className="md:col-span-3">
                        <SectionLabel label="Testimonials" />
                    </div>
                    <div className="flex flex-col gap-6 md:col-span-5 md:flex-row md:items-center md:justify-end md:gap-8">
                        <h2 className="font-heading text-3xl font-medium leading-[1.2] tracking-[-2px] text-ink md:max-w-[36rem] md:text-right md:text-[3.5rem]">
                            Hear their stories and see how we make a real
                            difference in people's lives.
                        </h2>

                        {/* Arrows */}
                        <div className="hidden shrink-0 gap-3 md:flex">
                            <button
                                type="button"
                                onClick={() => scrollToIndex(index - 1)}
                                aria-label="Previous testimonial"
                                className="group flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-300 ease-ecovista hover:bg-ink hover:text-white">
                                <ArrowIcon flip />
                            </button>
                            <button
                                type="button"
                                onClick={() => scrollToIndex(index + 1)}
                                aria-label="Next testimonial"
                                className="group flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-300 ease-ecovista hover:bg-ink hover:text-white">
                                <ArrowIcon />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Kartu testimoni */}
                <div className="pt-10">
                    <div
                        ref={trackRef}
                        onScroll={handleScroll}
                        onMouseEnter={() => {
                            if (timer.current) clearInterval(timer.current);
                        }}
                        onMouseLeave={resetTimer}
                        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {testimonials.map((t, i) => (
                            <figure
                                key={`${t.name}-${i}`}
                                className="relative aspect-[4/5] w-[85%] flex-none snap-start overflow-hidden rounded-card-lg bg-primary-deeper sm:w-[45%] lg:w-[calc((100%-2rem)/3)]">
                                <img
                                    src={t.image}
                                    alt={t.name}
                                    className="absolute inset-0 h-full w-full object-cover"
                                />

                                {/* Gradien agar teks terbaca */}
                                <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-ink/60 to-transparent" />
                                <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />

                                {/* Header brand */}
                                <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-2 p-5">
                                    <Logo size={26} />
                                    <span className="font-heading text-sm font-semibold text-white">
                                        CodexProject
                                    </span>
                                </div>

                                {/* Kutipan */}
                                <figcaption className="absolute inset-x-0 bottom-0 z-10 p-5">
                                    <QuoteIcon className="h-6 w-6 text-primary-light" />
                                    <p className="mt-3 font-sans text-sm leading-relaxed text-white md:text-base">
                                        {t.quote}
                                    </p>
                                    <div className="mt-4 border-t border-white/15 pt-3">
                                        <p className="font-heading text-sm font-semibold text-white">
                                            {t.name}
                                        </p>
                                        <p className="mt-0.5 font-sans text-xs text-white/60">
                                            {t.role}
                                        </p>
                                    </div>
                                </figcaption>
                            </figure>
                        ))}
                    </div>

                    {/* Dots */}
                    <div className="mt-6 flex justify-center gap-2 md:justify-start">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                type="button"
                                aria-label={`Go to testimonial ${i + 1}`}
                                onClick={() => scrollToIndex(i)}
                                className={`h-2 rounded-pill transition-all duration-500 ease-ecovista ${
                                    i === index
                                        ? "w-8 bg-primary"
                                        : "w-2 bg-ink/20 hover:bg-ink/40"
                                }`}
                            />
                        ))}
                    </div>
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

function QuoteIcon({ className = "" }) {
    return (
        <svg
            viewBox="0 0 120 120"
            fill="currentColor"
            className={className}
            aria-hidden="true">
            <path d="M7 66.3357V17H54.4365V66.3357H35.1105L49.7514 87.7343L32.1823 102L7 66.3357Z" />
            <path d="M65.5635 66.3357V17H113V66.3357H93.674L108.315 87.7343L90.7459 102L65.5635 66.3357Z" />
        </svg>
    );
}
