"use client";

import Link from "next/link";
import { Clock, Users } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";

export default function UpcomingProgram() {
  return (
    <SectionWrapper className="bg-sage text-white">
      <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
        <div className="max-w-lg text-center md:text-left">
          <span className="text-sm font-medium uppercase tracking-wider text-white/70">
            Ближайший старт
          </span>
          <h2 className="mt-2 font-heading text-3xl font-semibold md:text-4xl">
            «Здоровый малыш»
          </h2>
          <p className="mt-3 text-white/80">
            7-дневная программа для мам: остеопатия + развитие + питание.
            Telegram + Zoom + домашние задания.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm text-white/70 md:justify-start">
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              7 дней
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4" aria-hidden="true" />
              Осталось мест: 12 из 30
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 text-center">
          <span className="text-3xl font-semibold">4 990 ₽</span>
          <Link
            href="/programs/zdorovyj-malysh"
            className="rounded-lg bg-terracotta px-8 py-3.5 font-medium text-white transition-colors hover:bg-terracotta-dk"
          >
            Записаться
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
