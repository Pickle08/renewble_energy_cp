// src/pages/Contact.jsx
import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import SectionLabel from "../components/ui/SectionLabel";
import Button from "../components/ui/Button";
import CTASection from "../components/sections/CTASection";

const CONTACT_ITEMS = [
    {
        icon: Mail,
        label: "Email",
        value: "hello@renewableenergy.id",
    },
    {
        icon: Phone,
        label: "Phone",
        value: "+62 812-3456-7890",
    },
    {
        icon: MapPin,
        label: "Office",
        value: "Jakarta, Indonesia",
    },
];

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [status, setStatus] = useState("idle");

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("submitting");
        try {
            await new Promise((resolve) => setTimeout(resolve, 800));
            setStatus("success");
            setFormData({ name: "", email: "", message: "" });
        } catch {
            setStatus("error");
        }
    };

    return (
        <>
            <section className="bg-white px-5 pb-16 pt-36 md:px-10 md:pt-48">
                <div className="mx-auto max-w-huge">
                    <SectionLabel label="Contact Us" />
                    <h1 className="mt-6 max-w-2xl font-heading text-4xl font-semibold leading-[1.1] tracking-[-2px] text-ink md:text-[4.5rem]">
                        Let’s Work Together Toward A Cleaner Future.
                    </h1>
                </div>
            </section>

            <section className="bg-white px-5 pb-24 md:px-10">
                <div className="mx-auto grid max-w-huge grid-cols-1 gap-16 md:grid-cols-2">
                    {/* Info */}
                    <div className="flex flex-col gap-8">
                        {CONTACT_ITEMS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.label}
                                    className="flex items-center gap-5">
                                    <span className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-primary-mint text-primary">
                                        <Icon size={22} />
                                    </span>
                                    <div>
                                        <p className="font-sans text-sm text-ink/76">
                                            {item.label}
                                        </p>
                                        <p className="font-heading text-xl font-semibold text-ink">
                                            {item.value}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Form */}
                    <div className="rounded-card-lg border border-ink/8 p-6 md:p-10">
                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-1 block font-sans text-sm font-medium text-ink">
                                    Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-[10px] border border-ink/10 px-4 py-3 font-sans text-sm text-ink outline-none transition-colors focus:border-primary"
                                    placeholder="Your name"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-1 block font-sans text-sm font-medium text-ink">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-[10px] border border-ink/10 px-4 py-3 font-sans text-sm text-ink outline-none transition-colors focus:border-primary"
                                    placeholder="you@email.com"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="message"
                                    className="mb-1 block font-sans text-sm font-medium text-ink">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="w-full resize-none rounded-[10px] border border-ink/10 px-4 py-3 font-sans text-sm text-ink outline-none transition-colors focus:border-primary"
                                    placeholder="Tell us about your project"
                                />
                            </div>

                            {status === "success" && (
                                <p className="rounded-[10px] bg-primary-mint px-4 py-3 font-sans text-sm text-primary">
                                    Message sent — we’ll get back to you soon!
                                </p>
                            )}
                            {status === "error" && (
                                <p className="rounded-[10px] bg-red-50 px-4 py-3 font-sans text-sm text-red-600">
                                    Something went wrong. Please try again.
                                </p>
                            )}

                            <Button
                                type="submit"
                                fullWidth
                                disabled={status === "submitting"}>
                                {status === "submitting"
                                    ? "Sending..."
                                    : "Send Message"}
                            </Button>
                        </form>
                    </div>
                </div>
            </section>

            <CTASection />
        </>
    );
}
