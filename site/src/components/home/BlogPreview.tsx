import Link from "next/link";
import SectionWrapper from "@/components/layout/SectionWrapper";

const posts = [
  {
    slug: "psychosomatics-what-is-it",
    category: "Психосоматика",
    title: "Психосоматика: что это такое простыми словами",
    excerpt:
      "Почему стресс «застревает» в теле и как интегративный подход помогает разорвать этот цикл",
    date: "25 марта 2026",
  },
  {
    slug: "why-baby-cries",
    category: "Для мам",
    title: "Почему младенец плачет: 5 причин из остеопатии",
    excerpt:
      "Колики, срыгивания, плохой сон — когда причина не в животике, а в черепе",
    date: "20 марта 2026",
  },
  {
    slug: "magnesium-deficiency-women",
    category: "Нутрициология",
    title: "Дефицит магния у женщин: симптомы и решение",
    excerpt:
      "Тревожность, судороги, бессонница — как распознать дефицит и восполнить его правильно",
    date: "15 марта 2026",
  },
];

export default function BlogPreview() {
  return (
    <SectionWrapper className="bg-sage-light">
      <h2 className="text-center font-heading text-3xl font-semibold text-graphite md:text-4xl">
        Блог
      </h2>
      <p className="mt-3 text-center text-text-muted">
        Образовательные статьи об интегративной медицине
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
          >
            <span className="text-xs font-medium uppercase tracking-wider text-sage">
              {post.category}
            </span>
            <h3 className="mt-2 font-heading text-xl font-semibold text-graphite group-hover:text-sage transition-colors">
              {post.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
              {post.excerpt}
            </p>
            <span className="mt-4 text-xs text-hint">{post.date}</span>
          </Link>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/blog"
          className="text-sm font-medium text-sage transition-colors hover:text-sage-dark"
        >
          Читать блог &rarr;
        </Link>
      </div>
    </SectionWrapper>
  );
}
