import { Award, GraduationCap, BookOpen, Stethoscope, Users } from "lucide-react";

const badges = [
  { icon: Award, label: "30+ лет опыта" },
  { icon: GraduationCap, label: "К.м.н." },
  { icon: BookOpen, label: "16 лет преподавания" },
  { icon: Stethoscope, label: "Невролог высш. кат." },
  { icon: Users, label: "5000+ пациентов" },
];

export default function TrustBar() {
  return (
    <section className="bg-sage-light px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 md:gap-10">
        {badges.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-2 text-sm font-medium text-sage-dark"
          >
            <Icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
