import Link from "next/link";
import SectionWrapper from "@/components/layout/SectionWrapper";

export default function ClubCTA() {
  return (
    <SectionWrapper className="bg-cream">
      <div className="rounded-3xl bg-sand p-8 text-center md:p-12">
        <span className="text-sm font-medium uppercase tracking-wider text-sage">
          Сообщество
        </span>
        <h2 className="mt-3 font-heading text-3xl font-semibold text-graphite md:text-4xl">
          Клуб «Целостность»
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-text-muted">
          Ежемесячные live-эфиры, библиотека контента, закрытый чат и
          приоритетная запись на программы.
        </p>
        <p className="mt-3 font-medium text-terracotta">
          + скидка 15% на всю линейку Agenyz для участников
        </p>

        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
          <Link
            href="/club"
            className="rounded-lg bg-terracotta px-8 py-3.5 font-medium text-white transition-colors hover:bg-terracotta-dk"
          >
            Вступить в клуб — 2 490 ₽/мес
          </Link>
          <Link
            href="/club"
            className="text-sm font-medium text-sage transition-colors hover:text-sage-dark"
          >
            Подробнее &rarr;
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
