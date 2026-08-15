import Button from "../ui/Button";
import SectionLabel from "../ui/SectionLabel";
import ctaImage from "../../assets/images/cta-bg.webp";

export default function CTASection() {
    return (
        <section className="relative flex flex-col overflow-hidden bg-primary-deeper">
            <img
                src={ctaImage}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
            />
            {/* overlay-half-upper: gradient dari atas (primary-100 60% -> transparan) */}
            <div className="absolute inset-x-0 top-0 h-[70%] bg-gradient-to-b from-primary-deeper/60 to-transparent" />

            <div className="relative z-10 flex w-full flex-col items-center px-10 py-10 md:px-10">
                <div className="flex w-full max-w-[60rem] flex-col items-center gap-8 py-24 text-center md:py-32">
                    <SectionLabel dark label="THE FUTURE IS CLEAN" />
                    <h2 className="max-w-4xl font-heading text-4xl font-medium leading-[1.2] tracking-[-2px] text-white md:text-[4rem]">
                        Powering a sustainable world, one panel at a time
                    </h2>
                    <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
                        <Button to="/contact">Discover More</Button>
                        <Button variant="secondary" to="/services">
                            Our Services
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
