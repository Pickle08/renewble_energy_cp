import SectionLabel from "../ui/SectionLabel";
import codexLogo from "../../assets/images/logos/codex.png";

const LOGO_COUNT = 8;

export default function PartnerLogos() {
    const logos = Array.from({ length: LOGO_COUNT * 2 }, (_, i) => i);

    return (
        <section className="overflow-hidden bg-white pb-16 pt-0">
            <div className="mx-auto flex max-w-huge flex-col items-center gap-8 px-5 md:px-10">
                <SectionLabel label="Trusted exciting partner" />

                <div className="relative w-full max-w-[70rem] overflow-hidden">
                    <div className="logo-shading left" />
                    <div className="logo-shading right" />

                    <div
                        className="marquee-track items-center"
                        style={{ animationDuration: "120s" }}>
                        {logos.map((_, index) => (
                            <div
                                key={index}
                                className="flex w-44 flex-none items-center justify-center px-6 md:w-60">
                                <img
                                    src={codexLogo}
                                    alt="Codex Project"
                                    className="h-12 w-auto object-contain opacity-60"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
