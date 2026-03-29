"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { programs, programCategories } from "@/data/programs";
import { Badge } from "@/components/ui/badge";
import SectionWrapper from "@/components/layout/SectionWrapper";

const statusColors: Record<string, string> = {
  open: "bg-sage text-white",
  soon: "bg-terracotta/10 text-terracotta",
  closed: "bg-taupe/30 text-text-muted",
};

export default function ProgramsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? programs
      : programs.filter((p) => p.category === activeCategory);

  return (
    <>
      <SectionWrapper className="bg-cream">
        <h1 className="text-center font-heading text-4xl font-semibold text-graphite md:text-5xl">
          Программы
        </h1>
        <p className="mt-3 text-center text-text-muted">
          От первого знакомства до глубокой индивидуальной работы
        </p>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {programCategories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === cat.value
                  ? "bg-sage text-white"
                  : "bg-sage-light text-sage hover:bg-sage/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Programs grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((program) => (
            <Link
              key={program.slug}
              href={`/programs/${program.slug}`}
              className="group flex flex-col rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <Badge className={statusColors[program.status]}>
                  {program.statusLabel}
                </Badge>
                <span className="text-xs text-text-muted">
                  {program.duration}
                </span>
              </div>

              <h2 className="mt-3 font-heading text-xl font-semibold text-graphite transition-colors group-hover:text-sage">
                {program.title}
              </h2>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
                {program.description}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-taupe/20 pt-4">
                <span className="text-xl font-semibold text-terracotta">
                  {program.price}
                </span>
                <span className="flex items-center gap-1 text-sm font-medium text-sage transition-colors group-hover:text-sage-dark">
                  Подробнее
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </SectionWrapper>

      {/* Club banner */}
      <SectionWrapper className="bg-sage text-white">
        <div className="text-center">
          <p className="font-heading text-2xl font-semibold md:text-3xl">
            Или вступите в клуб «Целостность»
          </p>
          <p className="mt-3 text-white/80">
            Все эфиры, архив материалов, комьюнити + скидка 15% на Agenyz —
            за 2 490 ₽/мес
          </p>
          <Link
            href="/club"
            className="mt-6 inline-block rounded-lg bg-terracotta px-8 py-3.5 font-medium transition-colors hover:bg-terracotta-dk"
          >
            Вступить в клуб
          </Link>
        </div>
      </SectionWrapper>
    </>
  );
}
