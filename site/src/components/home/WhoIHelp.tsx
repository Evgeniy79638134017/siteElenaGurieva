import { Baby, Heart, Apple, Leaf } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";

const cards = [
  {
    icon: Baby,
    title: "Мамы и малыши",
    desc: "Остеопатия для младенцев, коррекция после родов, подготовка к родам",
  },
  {
    icon: Heart,
    title: "Стресс и психосоматика",
    desc: "Гипнотерапия при тревожности, депрессии, панических атаках, бессоннице",
  },
  {
    icon: Apple,
    title: "Питание и нутрициология",
    desc: "Протоколы нутрицевтики Agenyz, коррекция дефицитов, гормональный баланс",
  },
  {
    icon: Leaf,
    title: "Целостный подход",
    desc: "Интегративная медицина: тело + психика + мозг. Работа с первопричиной",
  },
];

export default function WhoIHelp() {
  return (
    <SectionWrapper className="bg-cream">
      <h2 className="text-center font-heading text-3xl font-semibold text-graphite md:text-4xl">
        Кому я помогаю
      </h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-light text-sage">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-graphite">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
