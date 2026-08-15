// src/pages/BlogDetail.jsx
import { useParams, NavLink, Navigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SectionLabel from "../components/ui/SectionLabel";
import CTASection from "../components/sections/CTASection";
import { blogPosts } from "../data/content";

export default function BlogDetail() {
    const { slug } = useParams();
    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) {
        return <Navigate to="/blog" replace />;
    }

    return (
        <article className="bg-white">
            <section className="relative overflow-hidden bg-primary-deeper">
                <img
                    src={post.image}
                    alt={post.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <div className="relative z-10 flex min-h-[24rem] flex-col justify-end px-5 pb-12 pt-40 md:min-h-[30rem] md:px-10">
                    <SectionLabel dark label="Our Blog" />
                    <h1 className="mt-4 max-w-3xl font-heading text-3xl font-medium leading-[1.15] tracking-[-2px] text-white md:text-[3.5rem]">
                        {post.title}
                    </h1>
                    <div className="mt-4 flex items-center gap-4">
                        <p className="label-tiny font-semibold text-primary-light">
                            {post.category}
                        </p>
                        <span className="h-1 w-1 rounded-full bg-white/60" />
                        <p className="font-sans text-sm text-white/80">
                            {post.date}
                        </p>
                    </div>
                </div>
            </section>

            <section className="px-5 py-16 md:px-10 md:py-24">
                <div className="mx-auto max-w-2xl">
                    <NavLink
                        to="/blog"
                        className="group inline-flex items-center gap-2 font-sans text-sm font-medium text-primary transition-colors hover:text-primary-dark">
                        <ArrowLeft
                            size={15}
                            className="transition-transform duration-300 group-hover:-translate-x-1"
                        />
                        Back to Blog
                    </NavLink>

                    <div className="mt-8 flex flex-col">
                        {renderContent(post.content)}
                    </div>
                </div>
            </section>

            <CTASection />
        </article>
    );
}

// Render [label](url) jadi link, supaya sumber bisa diklik
function renderInline(text) {
    const parts = [];
    const re = /\[([^\]]+)\]\(([^)]+)\)/g;
    let last = 0;
    let match;
    while ((match = re.exec(text)) !== null) {
        if (match.index > last) {
            parts.push(text.slice(last, match.index));
        }
        parts.push(
            <a
                key={match.index}
                href={match[2]}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary-dark">
                {match[1]}
            </a>,
        );
        last = match.index + match[0].length;
    }
    if (last < text.length) {
        parts.push(text.slice(last));
    }
    return parts;
}

// Paragraf + subjudul (## ), plus daftar numbered di bagian "Sources"
function renderContent(content) {
    const blocks = content.split(/\n\n+/);
    const nodes = [];
    let inSources = false;
    let listItems = [];

    const flushList = () => {
        if (listItems.length === 0) return;
        nodes.push(
            <ol
                key={`sources-${nodes.length}`}
                className="mt-6 list-decimal space-y-2 pl-5 font-sans text-base leading-relaxed text-ink/76">
                {listItems}
            </ol>,
        );
        listItems = [];
    };

    blocks.forEach((block, i) => {
        if (block.startsWith("## ")) {
            flushList();
            const title = block.slice(3);
            inSources = title.toLowerCase() === "sources";
            nodes.push(
                <h2
                    key={i}
                    className="mt-12 font-heading text-2xl font-medium tracking-[-1px] text-ink md:text-3xl">
                    {title}
                </h2>,
            );
        } else if (inSources && /^\d+\.\s/.test(block)) {
            listItems.push(
                <li key={i}>{renderInline(block.replace(/^\d+\.\s/, ""))}</li>,
            );
        } else {
            flushList();
            nodes.push(
                <p
                    key={i}
                    className="mt-6 font-sans text-lg leading-relaxed text-ink/88">
                    {renderInline(block)}
                </p>,
            );
        }
    });
    flushList();
    return nodes;
}
