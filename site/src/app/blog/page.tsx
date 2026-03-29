"use client";

import { useState } from "react";
import Link from "next/link";
import { blogPosts, categories } from "@/data/blog-posts";
import SectionWrapper from "@/components/layout/SectionWrapper";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? blogPosts
      : blogPosts.filter((p) => p.category === activeCategory);

  return (
    <SectionWrapper className="bg-cream">
      <h1 className="text-center font-heading text-4xl font-semibold text-graphite md:text-5xl">
        Блог
      </h1>
      <p className="mt-3 text-center text-text-muted">
        Образовательные статьи об интегративной медицине, основанные на научных
        исследованиях
      </p>

      {/* Filters */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === cat.value
                ? "bg-sage text-white"
                : "bg-sage-light text-sage hover:bg-sage/10"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Posts grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
          >
            <span className="text-xs font-medium uppercase tracking-wider text-sage">
              {post.categoryLabel}
            </span>
            <h2 className="mt-2 font-heading text-xl font-semibold text-graphite transition-colors group-hover:text-sage">
              {post.title}
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
              {post.excerpt}
            </p>
            <div className="mt-4 flex items-center justify-between text-xs text-hint">
              <span>
                {new Date(post.publishedAt).toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span>{post.sources.length} источников PubMed</span>
            </div>
          </Link>
        ))}
      </div>
    </SectionWrapper>
  );
}
