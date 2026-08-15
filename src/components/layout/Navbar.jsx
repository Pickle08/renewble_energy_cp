import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Button from "../ui/Button";
import ArrowRight from "../ui/ArrowRight";
import Logo from "../ui/Logo";
import heroBg from "../../assets/images/hero-bg.webp";

const NAV_LINKS = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Contact us", to: "/contact" },
];

const DROPDOWN_GROUPS = [
    {
        title: "Main Pages",
        links: [
            { label: "Home", to: "/" },
            { label: "Services", to: "/services" },
            { label: "Blog", to: "/blog" },
            { label: "About", to: "/about" },
            { label: "Contact", to: "/contact" },
        ],
    },
    {
        title: "Media",
        links: [
            { label: "Linkedin", href: "https://www.linkedin.com/" },
            { label: "X (Twitter)", href: "https://x.com/" },
            { label: "Instagram", href: "https://www.instagram.com/" },
            { label: "Facebook", href: "https://www.facebook.com/" },
        ],
    },
    {
        title: "Utility",
        links: [
            { label: "License", to: "#" },
            { label: "Style Guide", to: "#" },
            { label: "Changelogs", to: "#" },
        ],
    },
];

function BrandLogo() {
    return <Logo size={48} />;
}

function MenuLabel({ children }) {
    return (
        <span className="swap">
            <span className="s-a label-medium">{children}</span>
            <span className="s-b label-medium">{children}</span>
        </span>
    );
}

function DesktopLink({ label, to }) {
    const cls = ({ isActive }) =>
        `inline-flex items-center rounded-[10px] px-4 py-2 transition-all duration-300 ease-ecovista ${
            isActive ? "bg-ink text-white" : "text-ink hover:bg-ink/[0.04]"
        }`;
    return (
        <NavLink to={to} className={cls}>
            <MenuLabel>{label}</MenuLabel>
        </NavLink>
    );
}

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [pagesOpen, setPagesOpen] = useState(false);

    const closeMenu = () => {
        setIsOpen(false);
        setPagesOpen(false);
    };

    return (
        <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex justify-center">
            <div className="pointer-events-auto mx-auto w-full max-w-[125rem] px-5 py-4 md:px-10">
                <div className="flex items-center justify-between gap-4 rounded-[10px] border border-ink/8 bg-white px-2 py-2 md:px-3">
                    {/* Hamburger — mobile */}
                    <button
                        type="button"
                        onClick={() => setIsOpen((p) => !p)}
                        className="flex h-10 w-10 items-center justify-center rounded-[10px] text-ink transition-colors hover:bg-ink/[0.04] lg:hidden"
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}>
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>

                    {/* Desktop nav */}
                    <nav className="hidden items-center gap-1 lg:flex">
                        {NAV_LINKS.map((link) => (
                            <DesktopLink
                                key={link.to}
                                label={link.label}
                                to={link.to}
                            />
                        ))}

                        {/* Pages dropdown */}
                        <div className="group relative">
                            <button
                                type="button"
                                className="inline-flex items-center gap-2 rounded-[10px] px-4 py-2 text-ink transition-all duration-300 ease-ecovista hover:bg-ink/[0.04]">
                                <span className="swap">
                                    <span className="s-a label-medium">
                                        Pages
                                    </span>
                                    <span className="s-b label-medium">
                                        Pages
                                    </span>
                                </span>
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="h-4 w-4 text-ink/60 transition-transform duration-300 group-hover:rotate-180">
                                    <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M4.43057 8.51192C4.70014 8.19743 5.17361 8.161 5.48811 8.43057L12 14.0122L18.5119 8.43057C18.8264 8.16101 19.2999 8.19743 19.5695 8.51192C19.839 8.82642 19.8026 9.29989 19.4881 9.56946L12.4881 15.5695C12.2072 15.8102 11.7928 15.8102 11.5119 15.5695L4.51192 9.56946C4.19743 9.29989 4.161 8.82641 4.43057 8.51192Z"
                                    />
                                </svg>
                            </button>

                            {/* Dropdown panel */}
                            <div className="invisible absolute left-0 top-full z-30 mt-2 w-[46rem] max-w-[90vw] opacity-0 transition-all duration-300 ease-ecovista group-hover:visible group-hover:opacity-100">
                                <div className="flex gap-6 rounded-2xl border border-ink/8 bg-white p-6 shadow-xl">
                                    <div className="grid flex-1 grid-cols-3 gap-8">
                                        {DROPDOWN_GROUPS.map((group) => (
                                            <div key={group.title}>
                                                <p className="label-tiny text-ink/60">
                                                    {group.title}
                                                </p>
                                                <div className="mt-3 flex flex-col">
                                                    {group.links.map((link) =>
                                                        link.to ? (
                                                            <Link
                                                                key={link.label}
                                                                to={link.to}
                                                                className="py-1.5 font-sans text-sm text-ink transition-colors hover:text-primary">
                                                                {link.label}
                                                            </Link>
                                                        ) : (
                                                            <a
                                                                key={link.label}
                                                                href={link.href}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="py-1.5 font-sans text-sm text-ink transition-colors hover:text-primary">
                                                                {link.label}
                                                            </a>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <Link
                                        to="/contact"
                                        className="group/ads relative flex w-44 flex-col justify-between overflow-hidden rounded-xl bg-primary-dark">
                                        <img
                                            src={heroBg}
                                            alt=""
                                            className="absolute inset-0 h-full w-full object-cover opacity-40"
                                        />
                                        <div className="relative p-4">
                                            <p className="label-tiny text-primary-light">
                                                Interest on this website?
                                            </p>
                                            <p className="mt-1 font-sans text-sm font-semibold text-white">
                                                Get Started
                                            </p>
                                        </div>
                                        <span className="relative mb-3 ml-auto mr-3 text-white">
                                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/ads:translate-x-1" />
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </nav>

                    {/* Brand + CTA */}
                    <div className="flex items-center justify-end gap-4">
                        <NavLink to="/" aria-label="Home" className="block">
                            <BrandLogo />
                        </NavLink>
                        <Button to="/contact" className="hidden md:inline-flex">
                            Get Started
                        </Button>
                    </div>
                </div>

                {/* Mobile menu */}
                {isOpen && (
                    <div className="mt-2 flex flex-col rounded-[10px] border border-ink/8 bg-white p-4 lg:hidden">
                        {NAV_LINKS.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `rounded-[10px] px-4 py-2 font-sans text-base uppercase tracking-[2px] transition-colors ${
                                        isActive
                                            ? "bg-ink text-white"
                                            : "text-ink hover:bg-ink/[0.04]"
                                    }`
                                }>
                                {link.label}
                            </NavLink>
                        ))}

                        {/* Pages accordion */}
                        <div className="mt-1 border-t border-ink/8 pt-1">
                            <button
                                type="button"
                                onClick={() => setPagesOpen((p) => !p)}
                                aria-expanded={pagesOpen}
                                className="flex w-full items-center justify-between rounded-[10px] px-4 py-2 font-sans text-base uppercase tracking-[2px] text-ink transition-colors hover:bg-ink/[0.04]">
                                Pages
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className={`h-4 w-4 text-ink/60 transition-transform duration-300 ease-ecovista ${
                                        pagesOpen ? "rotate-180" : ""
                                    }`}>
                                    <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M4.43057 8.51192C4.70014 8.19743 5.17361 8.161 5.48811 8.43057L12 14.0122L18.5119 8.43057C18.8264 8.16101 19.2999 8.19743 19.5695 8.51192C19.839 8.82642 19.8026 9.29989 19.4881 9.56946L12.4881 15.5695C12.2072 15.8102 11.7928 15.8102 11.5119 15.5695L4.51192 9.56946C4.19743 9.29989 4.161 8.82641 4.43057 8.51192Z"
                                    />
                                </svg>
                            </button>

                            {pagesOpen && (
                                <div className="flex flex-col gap-5 px-4 pb-4 pt-2">
                                    {DROPDOWN_GROUPS.map((group) => (
                                        <div key={group.title}>
                                            <p className="label-tiny text-ink/60">
                                                {group.title}
                                            </p>
                                            <div className="mt-2 flex flex-col">
                                                {group.links.map((link) =>
                                                    link.to ? (
                                                        <Link
                                                            key={link.label}
                                                            to={link.to}
                                                            onClick={closeMenu}
                                                            className="py-1.5 font-sans text-sm text-ink transition-colors hover:text-primary">
                                                            {link.label}
                                                        </Link>
                                                    ) : (
                                                        <a
                                                            key={link.label}
                                                            href={link.href}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            onClick={closeMenu}
                                                            className="py-1.5 font-sans text-sm text-ink transition-colors hover:text-primary">
                                                            {link.label}
                                                        </a>
                                                    ),
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="mt-1 border-t border-ink/8 pt-3">
                            <Button to="/contact" fullWidth onClick={closeMenu}>
                                Get Started
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
