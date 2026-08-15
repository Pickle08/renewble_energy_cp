// src/components/layout/Footer.jsx
// Layout mengikuti shadcnblocks "Footer 7" (logo + deskripsi + sosial di kiri,
// 3 kolom link di kanan, baris legal dengan border di bawah).
import { Link } from "react-router-dom";
import {
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaPinterest,
    FaTwitter,
} from "react-icons/fa";
import Logo from "../ui/Logo";
import { services } from "../../data/content";

const MAIN_PAGES = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Services", to: "/services" },
    { name: "Blog", to: "/blog" },
    { name: "Contact", to: "/contact" },
];

const UTILITY_LINKS = [
    { name: "License", to: "#" },
    { name: "Style Guide", to: "#" },
    { name: "Changelog", to: "#" },
];

const SOCIAL_LINKS = [
    {
        icon: FaLinkedin,
        href: "https://www.linkedin.com/",
        label: "LinkedIn",
    },
    { icon: FaTwitter, href: "https://x.com/", label: "X / Twitter" },
    {
        icon: FaInstagram,
        href: "https://www.instagram.com/",
        label: "Instagram",
    },
    {
        icon: FaFacebook,
        href: "https://www.facebook.com/",
        label: "Facebook",
    },
    {
        icon: FaPinterest,
        href: "https://www.pinterest.com/",
        label: "Pinterest",
    },
];

const LEGAL_LINKS = [
    { name: "Terms and Conditions", href: "#" },
    { name: "Privacy Policy", href: "#" },
];

function FooterLink({ name, to }) {
    return (
        <li className="font-medium hover:text-primary">
            <Link to={to}>{name}</Link>
        </li>
    );
}

export default function Footer() {
    return (
        <footer className="bg-white pt-16 pb-8 md:pt-24 md:pb-12">
            <div className="mx-auto max-w-huge px-5 md:px-10">
                <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-start">
                    {/* Brand + deskripsi + sosial */}
                    <div className="flex w-full flex-col justify-between gap-6">
                        <Link to="/" aria-label="Home">
                            <Logo size={40} />
                        </Link>
                        <p className="max-w-xs text-sm leading-relaxed text-ink/60">
                            You're not just getting clean energy — you're
                            getting a partner committed to a sustainable future.
                        </p>
                        <ul className="flex items-center gap-6 text-ink/60">
                            {SOCIAL_LINKS.map((social) => (
                                <li
                                    key={social.label}
                                    className="font-medium transition-colors duration-300 ease-ecovista hover:text-primary">
                                    <a
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}>
                                        <social.icon className="h-5 w-5" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Kolom link */}
                    <div className="grid w-full grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 lg:gap-20">
                        <div>
                            <h3 className="mb-4 font-semibold tracking-tight text-ink">
                                Main Pages
                            </h3>
                            <ul className="flex flex-col gap-3 text-sm text-ink/60">
                                {MAIN_PAGES.map((link) => (
                                    <FooterLink
                                        key={link.name}
                                        name={link.name}
                                        to={link.to}
                                    />
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="mb-4 font-semibold tracking-tight text-ink">
                                Services
                            </h3>
                            <ul className="flex flex-col gap-3 text-sm text-ink/60">
                                {services.slice(0, 4).map((service) => (
                                    <FooterLink
                                        key={service.slug}
                                        name={service.title}
                                        to={`/services/${service.slug}`}
                                    />
                                ))}
                            </ul>
                        </div>

                        <div className="col-span-2 md:col-span-1">
                            <h3 className="mb-4 font-semibold tracking-tight text-ink">
                                Utility
                            </h3>
                            <ul className="flex flex-col gap-3 text-sm text-ink/60">
                                {UTILITY_LINKS.map((link) => (
                                    <FooterLink
                                        key={link.name}
                                        name={link.name}
                                        to={link.to}
                                    />
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Baris legal */}
                <div className="mt-8 flex flex-col justify-between gap-4 border-t border-ink/8 py-8 text-xs font-medium text-ink/60 md:flex-row md:items-center">
                    <p>
                        © {new Date().getFullYear()} CodexProject. All rights
                        reserved.
                    </p>
                    <ul className="flex flex-col gap-2 sm:flex-row sm:gap-6">
                        {LEGAL_LINKS.map((link) => (
                            <li
                                key={link.name}
                                className="transition-colors duration-300 ease-ecovista hover:text-primary">
                                <a href={link.href}>{link.name}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    );
}
