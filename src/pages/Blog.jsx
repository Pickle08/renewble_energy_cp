// src/pages/Blog.jsx
import { NavLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionLabel from "../components/ui/SectionLabel";
import CTASection from "../components/sections/CTASection";
import { blogPosts } from "../data/content";

export default function Blog() {
    return (
        <>
            <section className="bg-white px-5 pb-16 pt-36 md:px-10 md:pt-48">
                <div className="mx-auto max-w-huge">
                    <SectionLabel label="Our Blog" />
                    <h1 className="mt-6 max-w-2xl font-heading text-4xl font-semibold leading-[1.1] tracking-[-2px] text-ink md:text-[4.5rem]">
                        Insights On The Energy Transition.
                    </h1>
                </div>
            </section>

            <section className="bg-white px-5 pb-24 md:px-10">
                <div className="mx-auto grid max-w-huge grid-cols-1 gap-8 md:grid-cols-3">
                    {blogPosts.map((post) => (
                        <NavLink
                            key={post.slug}
                            to={`/blog/${post.slug}`}
                            className="group flex flex-col overflow-hidden rounded-card-lg border border-ink/8 bg-white transition-colors duration-300 hover:border-ink/20">
                            <div className="aspect-[16/10] overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="h-full w-full object-cover transition-transform duration-500 ease-ecovista group-hover:scale-105"
                                />
                            </div>
                            <div className="flex flex-1 flex-col p-6">
                                <p className="label-tiny font-semibold text-primary">
                                    {post.category}
                                </p>
                                <h2 className="mt-3 font-heading text-xl font-medium leading-snug text-ink">
                                    {post.title}
                                </h2>
                                <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-ink/76">
                                    {post.excerpt}
                                </p>
                                <span className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-primary">
                                    Read More
                                    <ArrowRight
                                        size={15}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </span>
                            </div>
                        </NavLink>
                    ))}
                </div>
            </section>

            <CTASection />
        </>
    );
}
