export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                heading: ['"Plus Jakarta Sans"', "sans-serif"],
            },
            colors: {
                primary: "#145246", // brand primary-60 (tombol, aksen)
                "primary-dark": "#11433a", // brand primary-80 (bg section dark)
                "primary-deeper": "#092521", // brand primary-100 (overlay CTA)
                "primary-light": "#81d4ba", // brand primary-40 (link di dark)
                "primary-mint": "#d7f4e8", // brand primary-20 (card-light)
                ink: "#1a1a17", // neutral black
            },
            borderRadius: {
                card: "12px",
                "card-lg": "1rem",
                pill: "100px",
            },
            maxWidth: {
                huge: "120rem",
            },
            transitionTimingFunction: {
                ecovista: "cubic-bezier(.77, 0, .175, 1)",
            },
            keyframes: {
                marquee: {
                    from: { transform: "translate3d(0, 0, 0)" },
                    to: { transform: "translate3d(-50%, 0, 0)" },
                },
            },
        },
    },
    plugins: [],
};
