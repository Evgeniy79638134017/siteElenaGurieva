"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import SectionWrapper from "@/components/layout/SectionWrapper";

const filters = ["Все", "Младенцы", "Дети", "Взрослые"] as const;
type Filter = (typeof filters)[number];

const cases = [
  {
    tag: "Младенцы" as const,
    title: "Младенец с трубочкой для питания",
    problem: "Не мог сосать, трубочка в носу, поза скорпиона после тяжёлых родов",
    solution: "Работа с подзатылочной зоной, освобождение компрессии ствола мозга",
    result: "Взял грудь прямо на сеансе. Мама расплакалась от радости",
    sessions: 1,
    quote: "О чудо — он сосёт!",
  },
  {
    tag: "Младенцы" as const,
    title: "Подвывих бедра у грудничка",
    problem: "Ползал «как раненый солдат» — одна нога подтягивалась, асимметрия складок",
    solution: "Остеопатическая коррекция + домашние упражнения для мамы",
    result: "Симметричное ползание через 2 сеанса, профилактика проблем с тазобедренным суставом",
    sessions: 2,
    quote: "Педиатр не поверила, что это тот же ребёнок.",
  },
  {
    tag: "Дети" as const,
    title: "Мальчик 5 лет без речи",
    problem: "Не говорил, 3 года работы с логопедами без результата. Диагноз — задержка речевого развития",
    solution: "Обнаружен «выдоховый череп» (деформация после кесарева). Освобождение осевых швов черепа",
    result: "К 7 годам пошёл в обычную школу, говорит нормально",
    sessions: 4,
    quote: "Нам сказали, что он необучаем. А он заговорил.",
  },
  {
    tag: "Дети" as const,
    title: "Хроническая боль в животе",
    problem: "Ребёнок жаловался на боли в животе, обследования не выявили патологий",
    solution: "Гипнотерапия: выявлен конфликт между родителями, который ребёнок «держал в животе»",
    result: "Боли исчезли, семейная гармония восстановлена",
    sessions: 3,
    quote: "Оказалось, болел не живот — болела душа.",
  },
  {
    tag: "Взрослые" as const,
    title: "Синдром карпального канала — операция отменена",
    problem: "Онемение руки, сильные боли по ночам, хирург рекомендовал операцию",
    solution: "Истинная компрессия — не в лучезапястном суставе, а в предплечье. Остеопатическое освобождение",
    result: "Полное устранение боли за 1 сеанс. Операция отменена",
    sessions: 1,
    quote: "Я не верила, что можно без операции.",
  },
  {
    tag: "Взрослые" as const,
    title: "Мама с тревожностью и бессонницей",
    problem: "Постоянная тревога, срывы на детей, не могла уснуть без таблеток 2 года",
    solution: "Комбинированный подход: остеопатия (зажимы в шее) + гипнотерапия (работа с установками)",
    result: "Сон восстановился, тревожность снизилась на 80%, перестала срываться на детей",
    sessions: 6,
    quote: "Я снова чувствую себя хорошей мамой.",
  },
];

export default function CasesPage() {
  const [filter, setFilter] = useState<Filter>("Все");

  const filtered = filter === "Все" ? cases : cases.filter((c) => c.tag === filter);

  return (
    <>
      <SectionWrapper className="bg-cream">
        <h1 className="text-center font-heading text-4xl font-semibold text-graphite md:text-5xl">
          Результаты
        </h1>
        <p className="mt-3 text-center text-text-muted">
          Реальные истории трансформации пациентов
        </p>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filter === f
                  ? "bg-sage text-white"
                  : "bg-sage-light text-sage hover:bg-sage/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Cases grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((c) => (
            <div
              key={c.title}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="bg-sage-light text-sage">
                  {c.tag}
                </Badge>
                <span className="text-xs text-text-muted">
                  {c.sessions} {c.sessions === 1 ? "сеанс" : c.sessions < 5 ? "сеанса" : "сеансов"}
                </span>
              </div>

              <h3 className="mt-3 font-heading text-xl font-semibold text-graphite">
                {c.title}
              </h3>

              <div className="mt-4 flex-1 space-y-3">
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-hint">Проблема</span>
                  <p className="mt-1 text-sm text-graphite">{c.problem}</p>
                </div>
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-hint">Решение</span>
                  <p className="mt-1 text-sm text-graphite">{c.solution}</p>
                </div>
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-hint">Результат</span>
                  <p className="mt-1 text-sm font-medium text-sage-dark">{c.result}</p>
                </div>
              </div>

              <p className="mt-5 border-t border-taupe/30 pt-4 font-accent text-lg text-graphite/80">
                &laquo;{c.quote}&raquo;
              </p>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mt-10 text-center text-xs text-hint">
          Каждый случай индивидуален. Результаты могут отличаться.
          Проконсультируйтесь со специалистом.
        </p>
      </SectionWrapper>
    </>
  );
}
