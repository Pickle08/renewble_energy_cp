import SectionLabel from "../ui/SectionLabel";
import ScrollHeading from "../ui/ScrollHeading";

export default function AboutSection() {
    return (
        <section className="bg-white px-5 py-20 md:px-10 md:py-20">
            <div className="mx-auto max-w-huge">
                <div className="mx-auto flex max-w-[70rem] flex-col items-center text-center">
                    <SectionLabel label="about us" />

                    <ScrollHeading className="mt-8 font-heading text-3xl font-medium leading-[1.2] tracking-[-2px] text-ink md:text-[3.5rem]">
                        We are a sustainability-driven energy solutions provider
                        dedicated to helping organizations transition toward
                        cleaner, more efficient power systems.
                    </ScrollHeading>

                    <p className="mt-8 max-w-3xl font-sans text-base leading-relaxed text-ink/76">
                        Through renewable integration, energy optimization, and
                        data-driven insights, we enable businesses to reduce
                        environmental impact while improving operational
                        performance.
                    </p>
                </div>
            </div>
        </section>
    );
}
