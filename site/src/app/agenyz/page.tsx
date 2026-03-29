import type { Metadata } from "next";
import Link from "next/link";
import { Leaf, ShieldCheck, FlaskConical } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Нутрициологическая поддержка",
  description:
    "Протоколы нутрицевтики Agenyz по проблемам здоровья. Рекомендую как врач, не как продавец. Скидка 15% для участников клуба.",
};

const reasons = [
  {
    icon: Leaf,
    title: "Земля обеднена",
    desc: "Современные продукты содержат значительно меньше витаминов и минералов, чем 50 лет назад. Даже при идеальном питании дефициты неизбежны.",
  },
  {
    icon: ShieldCheck,
    title: "Дефициты — часть диагноза",
    desc: "Как невролог я вижу: за тревожностью часто стоит дефицит магния, за усталостью — железо и B12, за гормональным сбоем — витамин D.",
  },
  {
    icon: FlaskConical,
    title: "Нутриенты — часть лечения",
    desc: "Добавки не заменяют лечение, но усиливают его. Правильно подобранный протокол ускоряет восстановление в 2-3 раза.",
  },
];

const protocols = [
  {
    title: "Стресс и сон",
    desc: "Магний, L-теанин, адаптогены. Для тех, кто не может расслабиться и уснуть",
    products: 5,
    color: "bg-sage-light text-sage",
  },
  {
    title: "Женские гормоны",
    desc: "Витамин D, омега-3, витекс. Для баланса цикла и репродуктивного здоровья",
    products: 4,
    color: "bg-terracotta/10 text-terracotta",
  },
  {
    title: "Здоровый ЖКТ",
    desc: "Пробиотики, L-глутамин, ферменты. Для тех, у кого вздутие, дискомфорт, нерегулярный стул",
    products: 4,
    color: "bg-sand text-graphite",
  },
  {
    title: "Энергия и иммунитет",
    desc: "Железо, B-комплекс, CoQ10, витамин C. Для тех, кто устаёт к обеду",
    products: 5,
    color: "bg-sage-light text-sage",
  },
];

export default function AgenyzPage() {
  return (
    <>
      {/* Hero */}
      <SectionWrapper className="bg-cream">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-heading text-4xl font-semibold text-graphite md:text-5xl">
            Нутрициологическая поддержка
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">
            Рекомендую как врач, не как продавец. Каждый протокол основан
            на&nbsp;клиническом опыте и&nbsp;научных данных.
          </p>
        </div>
      </SectionWrapper>

      {/* Why */}
      <SectionWrapper className="bg-sage-light">
        <div className="grid gap-6 md:grid-cols-3">
          {reasons.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl bg-white p-6 shadow-sm">
              <Icon className="h-8 w-8 text-sage" aria-hidden="true" />
              <h3 className="mt-4 font-heading text-xl font-semibold text-graphite">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Protocols */}
      <SectionWrapper className="bg-cream">
        <h2 className="text-center font-heading text-3xl font-semibold text-graphite md:text-4xl">
          Протоколы по проблемам
        </h2>
        <p className="mt-3 text-center text-text-muted">
          Модель Amy Myers: бандлы добавок + план + рекомендации врача
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {protocols.map((p) => (
            <Link
              key={p.title}
              href="/agenyz/protocols"
              className="group flex flex-col rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <Badge className={p.color}>{p.title}</Badge>
                <span className="text-xs text-text-muted">{p.products} продуктов</span>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">{p.desc}</p>
              <span className="mt-4 text-sm font-medium text-sage group-hover:text-sage-dark transition-colors">
                Подробнее &rarr;
              </span>
            </Link>
          ))}
        </div>

        {/* Club discount */}
        <div className="mt-8 rounded-2xl bg-sand p-6 text-center">
          <p className="text-lg font-medium text-terracotta">
            Участники клуба «Целостность»: скидка 15% на всю линейку Agenyz
          </p>
          <Link
            href="/club"
            className="mt-3 inline-block text-sm font-medium text-sage hover:text-sage-dark transition-colors"
          >
            Вступить в клуб &rarr;
          </Link>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="bg-sage text-white">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:gap-6">
          <a
            href="https://agenyz.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-terracotta px-8 py-3.5 font-medium text-white transition-colors hover:bg-terracotta-dk"
          >
            Перейти в каталог Agenyz
          </a>
          <Link
            href="/programs"
            className="text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            Марафон «Нутриенты жизни» &rarr;
          </Link>
        </div>
      </SectionWrapper>
    </>
  );
}
