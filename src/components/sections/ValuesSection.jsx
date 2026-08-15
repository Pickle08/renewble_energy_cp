import { Leaf, Users, Scale } from "lucide-react";
import SectionLabel from "../ui/SectionLabel";

const VALUES = [
    {
        icon: Leaf,
        title: "Environmental",
        description:
            "Reducing emissions, energy efficiency, renewable transition.",
    },
    {
        icon: Users,
        title: "Social",
        description:
            "Community development, employee wellbeing, diversity & inclusion.",
    },
    {
        icon: Scale,
        title: "Governance",
        description:
            "Transparency, ethics, compliance, responsible leadership.",
    },
];

export default function ValuesSection() {
    return (
        <section className="bg-white px-5 py-20 md:px-10 md:py-20">
            <div className="mx-auto max-w-huge">
                {/* divider */}
                <div className="h-px w-full bg-ink/8" />

                <div className="pt-12">
                    {/* Heading blok kiri (setengah lebar) */}
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-8">
                        <div className="flex flex-col gap-4 md:col-span-4">
                            <SectionLabel label="Company Value" />
                            <h2 className="font-heading text-3xl font-medium leading-[1.2] tracking-[-2px] text-ink md:text-[3.5rem]">
                                Our Commitment
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="pt-12">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                        {VALUES.map((value, index) => {
                            const Icon = value.icon;
                            const span =
                                index === 0 ? "md:col-span-2" : "md:col-span-1";
                            return (
                                <div
                                    key={value.title}
                                    className={`flex flex-col justify-between gap-12 rounded-card bg-primary-mint p-6 ${span}`}>
                                    <div className="flex flex-col gap-4">
                                        <div className="flex h-[3.6rem] w-[3.6rem] items-center justify-center rounded-full border border-ink/8 bg-primary-dark backdrop-blur">
                                            <Icon
                                                size={22}
                                                className="text-white"
                                            />
                                        </div>
                                        <h3 className="font-heading text-2xl font-semibold text-ink">
                                            {value.title}
                                        </h3>
                                    </div>
                                    <p className="font-sans text-base leading-relaxed text-ink/88">
                                        {value.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
