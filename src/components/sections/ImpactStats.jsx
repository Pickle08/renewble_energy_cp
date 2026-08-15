import SectionLabel from "../ui/SectionLabel";
import { impactStats } from "../../data/content";
import gallery1 from "../../assets/images/gallery/gallery-1.webp";

export default function ImpactStats() {
    return (
        <section className="bg-white px-5 py-20 md:px-10 md:py-20">
            <div className="mx-auto max-w-huge">
                {/* Headline */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-8">
                    <div className="flex flex-col gap-4 md:col-span-4">
                        <SectionLabel label="Global Impact" />
                        <h2 className="font-heading text-3xl font-medium leading-[1.2] tracking-[-2px] text-ink md:text-[3.5rem]">
                            Powering a Cleaner Planet Through Measurable Impact.
                        </h2>
                    </div>
                </div>

                <div className="pt-24">
                    <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-8">
                        {/* Gambar kotak kiri */}
                        <div className="md:col-span-4">
                            <div className="aspect-square w-[90%] overflow-hidden rounded-card">
                                <img
                                    src={gallery1}
                                    alt="Renewable energy impact"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Statistik kanan */}
                        <div className="flex w-full flex-col gap-8 md:col-span-4">
                            <p className="max-w-lg font-sans text-lg leading-relaxed text-ink/88">
                                Our global footprint shows our commitment to
                                sustainable energy and reducing environmental
                                impact.
                            </p>

                            <div className="grid grid-cols-2 gap-x-16 gap-y-12">
                                {impactStats.map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="flex flex-col gap-4">
                                        <div className="flex items-end gap-2">
                                            <span className="font-heading text-4xl font-semibold leading-none text-ink md:text-5xl">
                                                {stat.value}
                                            </span>
                                            <span className="pb-0.5 font-heading text-xl text-primary md:text-2xl">
                                                {stat.label}
                                            </span>
                                        </div>
                                        <p className="font-sans text-sm leading-relaxed text-ink/76">
                                            {stat.caption}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
