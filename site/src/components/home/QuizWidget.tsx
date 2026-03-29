"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Frown, Brain, Baby, BatteryLow } from "lucide-react";

const options = [
  {
    icon: Frown,
    label: "Боли",
    desc: "Спина, шея, голова, суставы",
    concern: "боли",
  },
  {
    icon: Brain,
    label: "Стресс",
    desc: "Тревожность, выгорание",
    concern: "стресс",
  },
  {
    icon: Baby,
    label: "Малыш",
    desc: "Проблемы после родов",
    concern: "малыш",
  },
  {
    icon: BatteryLow,
    label: "Усталость",
    desc: "Хроническая, дефициты",
    concern: "усталость",
  },
];

export default function QuizWidget() {
  return (
    <section className="bg-sand px-6 py-16 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-heading text-3xl font-semibold text-graphite md:text-4xl">
          Что вас беспокоит?
        </h2>
        <p className="mt-3 text-text-muted">
          Выберите основную проблему — и получите персональные рекомендации
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {options.map(({ icon: Icon, label, desc, concern }, i) => (
            <motion.div
              key={concern}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <Link
                href={`/quiz?concern=${concern}`}
                className="group flex flex-col items-center gap-3 rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-light text-sage transition-colors group-hover:bg-sage group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="font-medium text-graphite">{label}</span>
                <span className="text-xs text-text-muted">{desc}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
