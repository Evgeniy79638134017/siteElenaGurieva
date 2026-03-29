import type { Metadata } from "next";
import {
  Award,
  GraduationCap,
  BookOpen,
  Stethoscope,
  Brain,
  Heart,
} from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Обо мне",
  description:
    "Врач-невролог, остеопат, гипнотерапевт. 30+ лет практики, к.м.н., 16 лет преподавания в Институте остеопатии. Интегративный подход к здоровью.",
};

const timeline = [
  { year: "~1996", text: "Начало медицинской практики — неврология" },
  { year: "~2000", text: "Обучение остеопатии, начало интеграции подходов" },
  { year: "~2010", text: "Начало преподавания в Институте остеопатии" },
  { year: "~2018", text: "Освоение гипнотерапии, работа с психосоматикой" },
  {
    year: "Сегодня",
    text: "Интегративный врач: остеопатия + неврология + гипнотерапия + нутрициология",
  },
];

const badges = [
  { icon: Stethoscope, label: "Врач-невролог высшей категории" },
  { icon: Award, label: "Кандидат медицинских наук" },
  { icon: BookOpen, label: "16 лет преподавания в Институте остеопатии" },
  { icon: GraduationCap, label: "Сертифицированный остеопат" },
  { icon: Brain, label: "Гипнотерапевт" },
  { icon: Heart, label: "30+ лет клинической практики" },
];

const principles = [
  {
    title: "Целостность",
    desc: "Тело — единая система. Боль в спине может быть связана с внутренними органами, а тревожность — с зажимом в шее. Я работаю со всем организмом.",
  },
  {
    title: "Первопричина, а не симптомы",
    desc: "Не маскирую боль таблетками — нахожу и устраняю источник. Часто он совсем не там, где болит.",
  },
  {
    title: "Всё живое дышит и двигается",
    desc: "Каждая ткань тела обладает микроподвижностью. Там, где движение нарушено — возникает боль и дисфункция. Моя задача — всё раздышать.",
  },
  {
    title: "Раннее вмешательство",
    desc: "Особенно важно для младенцев. Мягкие ткани ребёнка пластичны — коррекция в первые месяцы предотвращает проблемы на годы вперёд.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <SectionWrapper className="bg-cream">
        <div className="flex flex-col items-center gap-10 md:flex-row md:gap-16">
          <div className="flex h-72 w-72 shrink-0 items-center justify-center rounded-3xl bg-sage-light text-center text-sm font-medium text-sage md:h-96 md:w-80">
            Профессиональное
            <br />
            фото (placeholder)
          </div>

          <div className="max-w-xl text-center md:text-left">
            <h1 className="font-heading text-4xl font-semibold text-graphite md:text-5xl">
              Врач, который слышит тело
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-text-muted">
              Я объединяю неврологию, остеопатию, гипнотерапию и нутрициологию
              в&nbsp;единый интегративный подход. За&nbsp;30+ лет практики
              я&nbsp;поняла: тело, психика и&nbsp;мозг&nbsp;&mdash; одна
              система. Лечить нужно человека, а&nbsp;не&nbsp;диагноз.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Badges */}
      <section className="bg-sage-light px-6 py-10">
        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm"
            >
              <Icon className="h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
              <span className="text-sm font-medium text-graphite">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <SectionWrapper className="bg-cream">
        <h2 className="text-center font-heading text-3xl font-semibold text-graphite md:text-4xl">
          Путь
        </h2>
        <div className="relative mx-auto mt-10 max-w-lg">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-taupe" />
          {timeline.map((item, i) => (
            <div key={i} className="relative mb-8 pl-10">
              <div className="absolute left-2.5 top-1.5 h-3 w-3 rounded-full bg-sage ring-4 ring-cream" />
              <Badge variant="secondary" className="bg-sage-light text-sage text-xs">
                {item.year}
              </Badge>
              <p className="mt-1 text-sm text-graphite">{item.text}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Philosophy */}
      <SectionWrapper className="bg-sand">
        <h2 className="text-center font-heading text-3xl font-semibold text-graphite md:text-4xl">
          Философия
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {principles.map(({ title, desc }) => (
            <div key={title} className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-heading text-xl font-semibold text-graphite">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Diplomas placeholder */}
      <SectionWrapper className="bg-cream">
        <h2 className="text-center font-heading text-3xl font-semibold text-graphite md:text-4xl">
          Дипломы и сертификаты
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="flex h-48 items-center justify-center rounded-2xl bg-sage-light text-sm text-sage"
            >
              Диплом {n} (placeholder)
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Quote */}
      <SectionWrapper className="bg-sage text-white">
        <p className="mx-auto max-w-2xl text-center font-accent text-2xl leading-relaxed md:text-3xl">
          &laquo;Интегративный врач&nbsp;&mdash; прообраз семейного врача
          будущего. Врача, который видит всю картину: тело, психику, мозг.&raquo;
        </p>
      </SectionWrapper>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Physician",
            name: "Елена Гурева",
            description:
              "Врач-невролог, остеопат, гипнотерапевт, к.м.н. 30+ лет практики, 16 лет преподавания.",
            medicalSpecialty: ["Neurology", "Osteopathic Medicine"],
            knowsAbout: ["Остеопатия", "Неврология", "Гипнотерапия", "Психосоматика", "Нутрициология"],
          }),
        }}
      />
    </>
  );
}
