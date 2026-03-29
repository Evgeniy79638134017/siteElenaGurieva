import Link from "next/link";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { Badge } from "@/components/ui/badge";

const cases = [
  {
    tag: "Младенец",
    problem: "Не мог сосать, трубочка в носу, поза скорпиона",
    result: "Взял грудь на первом сеансе. Мама расплакалась от радости",
    sessions: 1,
    quote: "О чудо — он сосёт!",
  },
  {
    tag: "Ребёнок 5 лет",
    problem: "Не говорил, безуспешные попытки с логопедами 3 года",
    result: "К 7 годам пошёл в обычную школу, говорит нормально",
    sessions: 4,
    quote: "Нам сказали, что он необучаем. А он заговорил.",
  },
  {
    tag: "Взрослый",
    problem: "Онемение руки, сильные боли по ночам, рекомендована операция",
    result: "Полное устранение боли за 1 сеанс. Операция отменена",
    sessions: 1,
    quote: "Я не верила, что можно без операции.",
  },
];

export default function Cases() {
  return (
    <SectionWrapper className="bg-cream">
      <h2 className="text-center font-heading text-3xl font-semibold text-graphite md:text-4xl">
        Результаты
      </h2>
      <p className="mt-3 text-center text-text-muted">
        Реальные истории трансформации
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {cases.map((c) => (
          <div
            key={c.quote}
            className="flex flex-col rounded-2xl bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <Badge variant="secondary" className="bg-sage-light text-sage">
                {c.tag}
              </Badge>
              <span className="text-xs text-text-muted">
                {c.sessions} {c.sessions === 1 ? "сеанс" : "сеанса"}
              </span>
            </div>

            <div className="mt-4 space-y-3 flex-1">
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-hint">
                  Проблема
                </span>
                <p className="mt-1 text-sm text-graphite">{c.problem}</p>
              </div>
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-hint">
                  Результат
                </span>
                <p className="mt-1 text-sm font-medium text-sage-dark">
                  {c.result}
                </p>
              </div>
            </div>

            <p className="mt-5 border-t border-taupe/30 pt-4 font-accent text-lg text-graphite/80">
              &laquo;{c.quote}&raquo;
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/cases"
          className="text-sm font-medium text-sage transition-colors hover:text-sage-dark"
        >
          Все результаты &rarr;
        </Link>
      </div>
    </SectionWrapper>
  );
}
