import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function ScrollHeading({
    as: Tag = "h2",
    children,
    className = "",
    ...props
}) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const split = new SplitText(el, { type: "chars" });

        const tween = gsap.fromTo(
            split.chars,
            { opacity: 0.24 },
            {
                opacity: 1,
                stagger: 0.04,
                ease: "none",
                scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.8,
                },
            },
        );

        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
            split.revert();
        };
    }, []);

    return (
        <Tag ref={ref} className={className} {...props}>
            {children}
        </Tag>
    );
}
