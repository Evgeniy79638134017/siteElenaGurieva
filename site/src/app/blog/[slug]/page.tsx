import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award } from "lucide-react";
import { blogPosts, getPostBySlug } from "@/data/blog-posts";
import type { PubMedSource } from "@/data/blog-posts";
import SectionWrapper from "@/components/layout/SectionWrapper";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Статья не найдена" };

  return {
    title: post.seoTitle,
    description: post.description,
    openGraph: {
      title: post.seoTitle,
      description: post.description,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const otherPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  // Split content by ## headings for rendering
  const sections = post.content.split(/\n(?=## )/).map((section) => {
    const lines = section.split("\n");
    const heading = lines[0].startsWith("## ") ? lines[0].replace("## ", "") : null;
    const body = heading ? lines.slice(1).join("\n").trim() : section.trim();
    return { heading, body };
  });

  return (
    <>
      <article>
        {/* Header */}
        <SectionWrapper className="bg-cream">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="text-sm text-sage transition-colors hover:text-sage-dark"
            >
              &larr; Все статьи
            </Link>

            <div className="mt-4">
              <span className="text-xs font-medium uppercase tracking-wider text-sage">
                {post.categoryLabel}
              </span>
              <h1 className="mt-2 font-heading text-3xl font-semibold text-graphite md:text-4xl lg:text-[42px] lg:leading-tight">
                {post.title}
              </h1>
              <p className="mt-4 text-lg text-text-muted">{post.description}</p>
            </div>

            {/* Author (E-E-A-T) */}
            <div className="mt-6 flex items-center gap-4 rounded-xl bg-sage-light p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sage text-white">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-graphite">{post.author.name}</p>
                <p className="text-xs text-text-muted">{post.author.title}</p>
                <p className="text-xs text-hint">{post.author.experience}</p>
              </div>
            </div>

            {/* Dates */}
            <div className="mt-4 flex gap-4 text-xs text-hint">
              <span>
                Опубликовано:{" "}
                {new Date(post.publishedAt).toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span>
                Обновлено:{" "}
                {new Date(post.updatedAt).toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </SectionWrapper>

        {/* Content */}
        <SectionWrapper className="bg-white">
          <div className="mx-auto max-w-3xl space-y-6">
            {sections.map((section, i) => (
              <div key={i}>
                {section.heading && (
                  <h2 className="mb-3 font-heading text-2xl font-semibold text-graphite">
                    {section.heading}
                  </h2>
                )}
                {section.body.split("\n\n").map((paragraph, j) => {
                  if (paragraph.startsWith("**") && paragraph.includes("**")) {
                    return (
                      <p
                        key={j}
                        className="mb-3 text-base leading-relaxed text-graphite"
                        dangerouslySetInnerHTML={{
                          __html: paragraph
                            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                            .replace(/\n- /g, "<br/>• "),
                        }}
                      />
                    );
                  }
                  if (paragraph.startsWith("- ")) {
                    const items = paragraph.split("\n").filter((l) => l.startsWith("- "));
                    return (
                      <ul key={j} className="mb-3 list-disc pl-6 space-y-1 text-base text-graphite">
                        {items.map((item, k) => (
                          <li key={k}>{item.replace(/^- /, "")}</li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={j} className="mb-3 text-base leading-relaxed text-graphite">
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            ))}
          </div>
        </SectionWrapper>

        {/* PubMed Sources */}
        <SectionWrapper className="bg-sage-light">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-heading text-2xl font-semibold text-graphite">
              Научные источники
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Статья основана на рецензируемых исследованиях из базы PubMed
            </p>

            <div className="mt-6 space-y-4">
              {post.sources.map((source: PubMedSource, i: number) => (
                <div
                  key={source.pmid}
                  className="rounded-xl bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage text-xs font-medium text-white">
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-graphite">
                        {source.title}
                      </p>
                      <p className="mt-1 text-xs text-text-muted">
                        {source.authors} — {source.journal}, {source.year}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <a
                          href={`https://pubmed.ncbi.nlm.nih.gov/${source.pmid}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md bg-sage-light px-2.5 py-1 text-xs font-medium text-sage transition-colors hover:bg-sage hover:text-white"
                        >
                          PubMed: {source.pmid}
                        </a>
                        {source.doi && (
                          <a
                            href={source.doi}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-md bg-sand px-2.5 py-1 text-xs font-medium text-graphite transition-colors hover:bg-taupe"
                          >
                            DOI
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionWrapper>

        {/* Disclaimer */}
        <div className="bg-sand px-6 py-6">
          <p className="mx-auto max-w-3xl text-center text-xs text-hint">
            Статья носит образовательный характер и не является медицинской
            рекомендацией. Имеются противопоказания. Проконсультируйтесь
            со специалистом. ФЗ-38, ФЗ-323.
          </p>
        </div>
      </article>

      {/* CTA */}
      <SectionWrapper className="bg-sage text-white">
        <div className="text-center">
          <p className="font-heading text-2xl font-semibold">
            Хотите разобраться в своей ситуации?
          </p>
          <p className="mt-2 text-white/80">
            Пройдите тест из 4 вопросов и получите персональные рекомендации
          </p>
          <Link
            href="/quiz"
            className="mt-4 inline-block rounded-lg bg-terracotta px-8 py-3.5 font-medium transition-colors hover:bg-terracotta-dk"
          >
            Пройти тест
          </Link>
        </div>
      </SectionWrapper>

      {/* Other posts */}
      <SectionWrapper className="bg-cream">
        <h2 className="text-center font-heading text-2xl font-semibold text-graphite">
          Другие статьи
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {otherPosts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group rounded-2xl bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-sage">
                {p.categoryLabel}
              </span>
              <h3 className="mt-1 font-heading text-lg font-semibold text-graphite transition-colors group-hover:text-sage">
                {p.title}
              </h3>
              <p className="mt-1 text-xs text-hint">
                {new Date(p.publishedAt).toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </Link>
          ))}
        </div>
      </SectionWrapper>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["MedicalWebPage", "Article"],
            headline: post.title,
            description: post.description,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            author: {
              "@type": "Person",
              name: post.author.name,
              jobTitle: post.author.title,
            },
            publisher: {
              "@type": "Organization",
              name: "Елена Гурева",
            },
            citation: post.sources.map((s) => ({
              "@type": "ScholarlyArticle",
              name: s.title,
              author: s.authors,
              isPartOf: { "@type": "Periodical", name: s.journal },
              datePublished: String(s.year),
              identifier: {
                "@type": "PropertyValue",
                propertyID: "PMID",
                value: s.pmid,
              },
            })),
          }),
        }}
      />
    </>
  );
}
