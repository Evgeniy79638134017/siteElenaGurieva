import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle,
  Users,
  Clock,
  Monitor,
  Award,
} from "lucide-react";
import { programs, getProgramBySlug } from "@/data/programs";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SectionWrapper from "@/components/layout/SectionWrapper";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return { title: "Программа не найдена" };
  return {
    title: program.title,
    description: program.description,
  };
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  return (
    <>
      {/* Hero */}
      <SectionWrapper className="bg-cream">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/programs"
            className="text-sm text-sage transition-colors hover:text-sage-dark"
          >
            &larr; Все программы
          </Link>

          <div className="mt-4">
            <Badge className="bg-sage text-white">{program.statusLabel}</Badge>
            <h1 className="mt-3 font-heading text-3xl font-semibold text-graphite md:text-4xl lg:text-[42px] lg:leading-tight">
              {program.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              {program.description}
            </p>
          </div>

          {/* Meta */}
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-text-muted">
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-sage" />
              {program.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <Monitor className="h-4 w-4 text-sage" />
              {program.format}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4 text-sage" />
              {program.categoryLabel}
            </span>
          </div>
        </div>
      </SectionWrapper>

      {/* For whom */}
      <SectionWrapper className="bg-sage-light">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-semibold text-graphite">
            Для кого
          </h2>
          <ul className="mt-4 space-y-3">
            {program.forWhom.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                <span className="text-graphite">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>

      {/* What's included */}
      <SectionWrapper className="bg-cream">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-semibold text-graphite">
            Что входит
          </h2>
          <div className="mt-4 space-y-3">
            {program.includes.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl bg-white px-5 py-4 shadow-sm"
              >
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                <span className="text-sm text-graphite">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Results */}
      <SectionWrapper className="bg-sage text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-semibold">Результат</h2>
          <ul className="mt-4 space-y-3">
            {program.results.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-white/70" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>

      {/* Expert block (E-E-A-T) */}
      <SectionWrapper className="bg-cream">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-4 rounded-2xl bg-sage-light p-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sage text-white">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <p className="font-heading text-lg font-semibold text-graphite">
                Елена Гурева
              </p>
              <p className="text-sm text-text-muted">
                Врач-невролог, остеопат, гипнотерапевт, к.м.н.
              </p>
              <p className="text-xs text-hint">
                30+ лет практики, 16 лет преподавания в Институте остеопатии
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Price + CTA */}
      <SectionWrapper className="bg-sand">
        <div className="mx-auto max-w-lg text-center">
          <p className="text-3xl font-semibold text-terracotta">
            {program.price}
          </p>
          {program.priceNote && (
            <p className="mt-1 text-sm text-text-muted">{program.priceNote}</p>
          )}
          <Link
            href="https://t.me/elena_gureva"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-lg bg-terracotta px-10 py-4 text-lg font-medium text-white transition-colors hover:bg-terracotta-dk"
          >
            Записаться
          </Link>
          <p className="mt-3 text-xs text-hint">
            Запись через Telegram. Ответ в течение 24 часов.
          </p>
        </div>
      </SectionWrapper>

      {/* FAQ */}
      {program.faq.length > 0 && (
        <SectionWrapper className="bg-cream">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center font-heading text-2xl font-semibold text-graphite">
              Частые вопросы
            </h2>
            <div className="mt-6">
              <Accordion>
                {program.faq.map((item, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger className="text-left text-graphite">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-text-muted">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </SectionWrapper>
      )}
    </>
  );
}
