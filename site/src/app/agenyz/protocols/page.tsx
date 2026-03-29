import type { Metadata } from "next";
import Link from "next/link";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Протоколы Agenyz",
  description:
    "Детальные протоколы нутрицевтики по проблемам: стресс и сон, женские гормоны, ЖКТ, энергия и иммунитет.",
};

const protocols = [
  {
    title: "Стресс и сон",
    slug: "stress",
    physiology:
      "Хронический стресс истощает надпочечники и снижает уровень магния — ключевого минерала для нервной системы. Без восполнения запасов организм не может выйти из режима «бей или беги».",
    products: [
      { name: "Магний бисглицинат", desc: "Лучшая форма для нервной системы, 400 мг/день" },
      { name: "L-теанин", desc: "Аминокислота из зелёного чая, снижает тревожность без сонливости" },
      { name: "Ашваганда", desc: "Адаптоген, снижает кортизол на 30% за 8 недель" },
      { name: "Мелатонин", desc: "Гормон сна, 1-3 мг за 30 мин до сна" },
      { name: "Витамины группы B", desc: "B6 + B12 — кофакторы синтеза серотонина и мелатонина" },
    ],
    recommendation: "Начните с магния и L-теанина. Ашваганду добавьте через 2 недели. Курс: 2-3 месяца.",
  },
  {
    title: "Женские гормоны",
    slug: "hormones",
    physiology:
      "Гормональный баланс зависит от витамина D (на самом деле — гормон), омега-3 (строительный материал для гормонов) и здоровья печени (выводит избыток эстрогена).",
    products: [
      { name: "Витамин D3 + K2", desc: "5000 МЕ/день, обязательно с K2 для усвоения кальция" },
      { name: "Омега-3 (EPA/DHA)", desc: "2000 мг/день, строительный материал для половых гормонов" },
      { name: "Индол-3-карбинол", desc: "Метаболизм эстрогена, из крестоцветных овощей" },
      { name: "Витекс (прутняк)", desc: "Регуляция пролактина и прогестерона, для второй фазы цикла" },
    ],
    recommendation: "Сдайте анализ на витамин D перед началом. Целевой уровень: 60-80 нг/мл. Курс: 3-6 месяцев.",
  },
  {
    title: "Здоровый ЖКТ",
    slug: "gut",
    physiology:
      "70% иммунитета — в кишечнике. Нарушение микробиома ведёт к воспалению, аллергиям, аутоиммунным проблемам и даже тревожности (ось кишечник-мозг).",
    products: [
      { name: "Пробиотик мультиштамм", desc: "50+ млрд КОЕ, Lactobacillus + Bifidobacterium" },
      { name: "L-глутамин", desc: "5 г/день, восстанавливает слизистую кишечника" },
      { name: "Ферменты", desc: "Протеаза + липаза + амилаза, при каждом приёме пищи" },
      { name: "Цинк карнозин", desc: "Защита слизистой желудка, при гастрите" },
    ],
    recommendation: "Начните с пробиотика и L-глутамина. Ферменты — если есть вздутие после еды. Курс: 2-3 месяца.",
  },
  {
    title: "Энергия и иммунитет",
    slug: "energy",
    physiology:
      "Хроническая усталость — часто следствие дефицита железа (особенно у женщин с обильными менструациями), витаминов группы B и CoQ10 (необходим митохондриям для выработки энергии).",
    products: [
      { name: "Железо бисглицинат", desc: "25-50 мг/день, не вызывает запоров (в отличие от сульфата)" },
      { name: "B-комплекс", desc: "Метилированные формы: метилфолат, метилкобаламин" },
      { name: "CoQ10 (убихинол)", desc: "100-200 мг/день, топливо для митохондрий" },
      { name: "Витамин C", desc: "1000 мг/день, усиливает усвоение железа" },
      { name: "Цинк", desc: "15-30 мг/день, иммунитет + гормоны + кожа" },
    ],
    recommendation: "Обязательно сдайте ферритин (не просто гемоглобин). Целевой ферритин: 50-80 нг/мл. Курс: 3-6 месяцев.",
  },
];

export default function ProtocolsPage() {
  return (
    <>
      <SectionWrapper className="bg-cream">
        <h1 className="text-center font-heading text-4xl font-semibold text-graphite md:text-5xl">
          Протоколы по проблемам
        </h1>
        <p className="mt-3 text-center text-text-muted">
          Каждый протокол — это проблема + физиология + продукты + рекомендации врача
        </p>
      </SectionWrapper>

      {protocols.map((protocol, idx) => (
        <SectionWrapper
          key={protocol.slug}
          id={protocol.slug}
          className={idx % 2 === 0 ? "bg-sage-light" : "bg-cream"}
        >
          <div className="mx-auto max-w-3xl">
            <Badge className="bg-sage text-white">{protocol.title}</Badge>

            <h2 className="mt-4 font-heading text-2xl font-semibold text-graphite md:text-3xl">
              {protocol.title}
            </h2>

            {/* Physiology */}
            <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-sm font-medium uppercase tracking-wider text-hint">
                Почему это важно
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-graphite">
                {protocol.physiology}
              </p>
            </div>

            {/* Products */}
            <div className="mt-6">
              <h3 className="text-sm font-medium uppercase tracking-wider text-hint">
                Мои рекомендации
              </h3>
              <div className="mt-3 space-y-3">
                {protocol.products.map((product) => (
                  <div
                    key={product.name}
                    className="flex flex-col gap-1 rounded-xl bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="font-medium text-graphite">{product.name}</span>
                    <span className="text-sm text-text-muted">{product.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Doctor recommendation */}
            <div className="mt-6 rounded-2xl border-2 border-sage/20 bg-white p-6">
              <h3 className="text-sm font-medium uppercase tracking-wider text-sage">
                Рекомендация врача
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-graphite">
                {protocol.recommendation}
              </p>
            </div>
          </div>
        </SectionWrapper>
      ))}

      {/* Club discount + CTA */}
      <SectionWrapper className="bg-sand">
        <div className="text-center">
          <p className="text-lg font-medium text-terracotta">
            Участники клуба «Целостность»: скидка 15% на всю линейку Agenyz
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <a
              href="https://agenyz.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-terracotta px-8 py-3.5 font-medium text-white transition-colors hover:bg-terracotta-dk"
            >
              Перейти в каталог Agenyz
            </a>
            <Link
              href="/club"
              className="text-sm font-medium text-sage transition-colors hover:text-sage-dark"
            >
              Вступить в клуб &rarr;
            </Link>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
