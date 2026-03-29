import SectionWrapper from "@/components/layout/SectionWrapper";
import { Sparkles, Search, Activity } from "lucide-react";

const principles = [
  {
    icon: Sparkles,
    title: "Целостность",
    desc: "Тело — единая система. Нельзя лечить орган, игнорируя остальное",
  },
  {
    icon: Search,
    title: "Первопричина",
    desc: "Не маскирую симптомы — нахожу и устраняю источник проблемы",
  },
  {
    icon: Activity,
    title: "Всё живое дышит",
    desc: "Восстановление подвижности тканей — основа здоровья",
  },
];

export default function Philosophy() {
  return (
    <SectionWrapper className="bg-sand">
      <div className="text-center">
        <p className="font-accent text-2xl leading-relaxed text-graphite/80 md:text-3xl">
          &laquo;Всё живое дышит и&nbsp;двигается.
          <br />
          Моя задача&nbsp;&mdash; всё раздышать.&raquo;
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {principles.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-sage-light text-sage">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-heading text-xl font-semibold text-graphite">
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
