import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";

const steps = [
  {
    title: "Марафон",
    price: "от 990 ₽",
    duration: "3–7 дней",
    desc: "Познакомиться с подходом и получить первые результаты",
    href: "/programs",
  },
  {
    title: "Программа",
    price: "от 9 900 ₽",
    duration: "4–8 недель",
    desc: "Глубокая работа с проблемой в группе с поддержкой эксперта",
    href: "/programs",
  },
  {
    title: "Клуб",
    price: "2 490 ₽/мес",
    duration: "навсегда",
    desc: "Эфиры, архив, комьюнити и скидка 15% на Agenyz",
    href: "/club",
  },
];

export default function ProductLadder() {
  return (
    <SectionWrapper className="bg-sage-light">
      <h2 className="text-center font-heading text-3xl font-semibold text-graphite md:text-4xl">
        Как начать
      </h2>
      <p className="mt-3 text-center text-text-muted">
        Продуктовая лестница: от знакомства к глубокой работе
      </p>

      <div className="mt-10 flex flex-col items-center gap-4 md:flex-row md:gap-0">
        {steps.map((step, i) => (
          <div key={step.title} className="flex items-center">
            <Link
              href={step.href}
              className="group flex w-64 flex-col rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md md:w-72"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-sage">
                Шаг {i + 1}
              </span>
              <span className="mt-2 font-heading text-2xl font-semibold text-graphite">
                {step.title}
              </span>
              <span className="mt-1 text-xl font-semibold text-terracotta">
                {step.price}
              </span>
              <span className="mt-0.5 text-xs text-text-muted">
                {step.duration}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {step.desc}
              </p>
            </Link>

            {i < steps.length - 1 && (
              <ArrowRight
                className="mx-2 hidden h-6 w-6 flex-shrink-0 text-sage md:block"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
