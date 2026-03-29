"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Frown,
  Brain,
  Baby,
  BatteryLow,
  Clock,
  CalendarClock,
  Infinity,
  Stethoscope,
  Hand,
  HeartHandshake,
  HelpCircle,
  Monitor,
  MapPin,
  Blend,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

/* ───── Data ───── */

type Step = "q1" | "q2" | "q3" | "q4" | "email" | "result";

interface QuizState {
  concern: string;
  duration: string;
  tried: string[];
  format: string;
  name: string;
  email: string;
}

const q1Options = [
  { value: "боли", label: "Боли", desc: "Спина, шея, голова, суставы", icon: Frown },
  { value: "стресс", label: "Стресс", desc: "Тревожность, выгорание", icon: Brain },
  { value: "малыш", label: "Малыш", desc: "Проблемы после родов", icon: Baby },
  { value: "усталость", label: "Усталость", desc: "Хроническая, дефициты", icon: BatteryLow },
];

const q2Options = [
  { value: "недавно", label: "Недавно", desc: "До 3 месяцев", icon: Clock },
  { value: "месяцы", label: "Несколько месяцев", desc: "3–12 месяцев", icon: CalendarClock },
  { value: "годы", label: "Годами", desc: "Больше года", icon: Infinity },
];

const q3Options = [
  { value: "медицина", label: "Традиционную медицину", icon: Stethoscope },
  { value: "массаж", label: "Массаж / мануальную терапию", icon: Hand },
  { value: "психолог", label: "Психолога / психотерапевта", icon: HeartHandshake },
  { value: "ничего", label: "Ничего / не знаю с чего начать", icon: HelpCircle },
];

const q4Options = [
  { value: "онлайн", label: "Онлайн", desc: "Из любой точки мира", icon: Monitor },
  { value: "офлайн", label: "Офлайн", desc: "Москва", icon: MapPin },
  { value: "оба", label: "Оба варианта", desc: "Гибкий формат", icon: Blend },
];

const recommendations: Record<string, { program: string; price: string; slug: string; desc: string }> = {
  боли: {
    program: "Интегративное восстановление",
    price: "14 900 ₽",
    slug: "svoboda-ot-scenariev",
    desc: "4-недельная программа: остеопатия + гипнотерапия для работы с болью через тело и психику",
  },
  стресс: {
    program: "Свобода от сценариев",
    price: "14 900 ₽",
    slug: "svoboda-ot-scenariev",
    desc: "4-недельная программа по работе с тревожностью, паническими атаками и психосоматикой",
  },
  малыш: {
    program: "Здоровый малыш",
    price: "4 990 ₽",
    slug: "zdorovyj-malysh",
    desc: "7-дневная программа для мам: остеопатия + развитие + питание малыша",
  },
  усталость: {
    program: "Нутриенты жизни",
    price: "3 990 ₽",
    slug: "nutrienty-zhizni",
    desc: "5-дневный марафон: восполнение дефицитов, энергия, гормональный баланс",
  },
};

const blogByTopic: Record<string, { title: string; slug: string }[]> = {
  боли: [
    { title: "Психосоматика болей в спине", slug: "psychosomatics-back-pain" },
    { title: "Когда остеопатия лучше операции", slug: "osteopathy-vs-surgery" },
  ],
  стресс: [
    { title: "Психосоматика: что это простыми словами", slug: "psychosomatics-what-is-it" },
    { title: "Гипноз и гипнотерапия: мифы и реальность", slug: "hypnotherapy-myths" },
  ],
  малыш: [
    { title: "Почему младенец плачет: 5 причин из остеопатии", slug: "why-baby-cries" },
    { title: "Кесарево: последствия для ребёнка", slug: "cesarean-consequences" },
  ],
  усталость: [
    { title: "Дефицит магния у женщин", slug: "magnesium-deficiency-women" },
    { title: "Почему продукты стеклянные", slug: "glass-products" },
  ],
};

/* ───── Component ───── */

const stepOrder: Step[] = ["q1", "q2", "q3", "q4", "email", "result"];

export default function QuizStepper() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [step, setStep] = useState<Step>("q1");
  const [state, setState] = useState<QuizState>({
    concern: "",
    duration: "",
    tried: [],
    format: "",
    name: "",
    email: "",
  });
  const [consent, setConsent] = useState(false);

  // Pre-select concern from query param (?concern=боли)
  useEffect(() => {
    const c = searchParams.get("concern");
    if (c && q1Options.some((o) => o.value === c)) {
      setState((s) => ({ ...s, concern: c }));
      setStep("q2");
    }
  }, [searchParams]);

  const stepIndex = stepOrder.indexOf(step);
  const progress = ((stepIndex + 1) / stepOrder.length) * 100;

  function selectAndNext(key: keyof QuizState, value: string, next: Step) {
    setState((s) => ({ ...s, [key]: value }));
    setStep(next);
  }

  function toggleTried(value: string) {
    setState((s) => ({
      ...s,
      tried: s.tried.includes(value)
        ? s.tried.filter((v) => v !== value)
        : [...s.tried, value],
    }));
  }

  function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!consent || !state.email) return;
    setStep("result");
    // TODO: save to Supabase via /api/quiz/submit
  }

  const rec = recommendations[state.concern] || recommendations["стресс"];
  const articles = blogByTopic[state.concern] || blogByTopic["стресс"];

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-2xl flex-col px-6 py-8">
      {/* Progress bar */}
      {step !== "result" && (
        <div className="mb-8">
          <div className="mb-2 flex justify-between text-xs text-text-muted">
            <span>
              {step === "email" ? "Почти готово" : `Вопрос ${stepIndex + 1} из 4`}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
          className="flex-1"
        >
          {/* Q1: Concern */}
          {step === "q1" && (
            <QuestionLayout title="Что вас беспокоит больше всего?">
              {q1Options.map((o) => (
                <OptionCard
                  key={o.value}
                  icon={o.icon}
                  label={o.label}
                  desc={o.desc}
                  selected={state.concern === o.value}
                  onClick={() => selectAndNext("concern", o.value, "q2")}
                />
              ))}
            </QuestionLayout>
          )}

          {/* Q2: Duration */}
          {step === "q2" && (
            <QuestionLayout title="Как давно это длится?">
              {q2Options.map((o) => (
                <OptionCard
                  key={o.value}
                  icon={o.icon}
                  label={o.label}
                  desc={o.desc}
                  selected={state.duration === o.value}
                  onClick={() => selectAndNext("duration", o.value, "q3")}
                />
              ))}
            </QuestionLayout>
          )}

          {/* Q3: Tried (multi-select) */}
          {step === "q3" && (
            <QuestionLayout title="Что уже пробовали?">
              {q3Options.map((o) => (
                <OptionCard
                  key={o.value}
                  icon={o.icon}
                  label={o.label}
                  selected={state.tried.includes(o.value)}
                  onClick={() => toggleTried(o.value)}
                />
              ))}
              <button
                onClick={() => setStep("q4")}
                disabled={state.tried.length === 0}
                className="mt-4 w-full rounded-lg bg-sage px-6 py-3 font-medium text-white transition-colors hover:bg-sage-dark disabled:opacity-50"
              >
                Далее
              </button>
            </QuestionLayout>
          )}

          {/* Q4: Format */}
          {step === "q4" && (
            <QuestionLayout title="Какой формат вам удобнее?">
              {q4Options.map((o) => (
                <OptionCard
                  key={o.value}
                  icon={o.icon}
                  label={o.label}
                  desc={o.desc}
                  selected={state.format === o.value}
                  onClick={() => selectAndNext("format", o.value, "email")}
                />
              ))}
            </QuestionLayout>
          )}

          {/* Email capture */}
          {step === "email" && (
            <div className="flex flex-1 flex-col justify-center">
              <h2 className="font-heading text-3xl font-semibold text-graphite md:text-4xl">
                Куда отправить рекомендации?
              </h2>
              <p className="mt-2 text-text-muted">
                Получите персональный план + серию «5 шагов к здоровью»
              </p>

              <form onSubmit={handleEmailSubmit} className="mt-8 space-y-4">
                <Input
                  placeholder="Ваше имя"
                  value={state.name}
                  onChange={(e) =>
                    setState((s) => ({ ...s, name: e.target.value }))
                  }
                  className="bg-white"
                  required
                />
                <Input
                  type="email"
                  placeholder="email@example.com"
                  value={state.email}
                  onChange={(e) =>
                    setState((s) => ({ ...s, email: e.target.value }))
                  }
                  className="bg-white"
                  required
                />

                <div className="flex items-start gap-3">
                  <Checkbox
                    id="quiz-consent"
                    checked={consent}
                    onCheckedChange={(v) => setConsent(v === true)}
                    className="mt-0.5"
                  />
                  <label
                    htmlFor="quiz-consent"
                    className="text-xs leading-relaxed text-text-muted"
                  >
                    Я даю согласие на обработку персональных данных в
                    соответствии с{" "}
                    <Link href="/privacy" className="text-sage underline">
                      Политикой обработки ПДн
                    </Link>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!consent}
                  className="w-full rounded-lg bg-terracotta px-6 py-3.5 font-medium text-white transition-colors hover:bg-terracotta-dk disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Получить рекомендации
                </button>
              </form>
            </div>
          )}

          {/* Result */}
          {step === "result" && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="font-heading text-3xl font-semibold text-graphite md:text-4xl">
                  {state.name ? `${state.name}, в` : "В"}аши рекомендации
                </h2>
                <p className="mt-2 text-text-muted">
                  На основе ваших ответов мы подобрали программу
                </p>
              </div>

              {/* Recommended program */}
              <div className="rounded-2xl border-2 border-sage bg-white p-6 shadow-sm">
                <span className="text-xs font-medium uppercase tracking-wider text-sage">
                  Рекомендуемая программа
                </span>
                <h3 className="mt-2 font-heading text-2xl font-semibold text-graphite">
                  {rec.program}
                </h3>
                <p className="mt-2 text-sm text-text-muted">{rec.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-2xl font-semibold text-terracotta">
                    {rec.price}
                  </span>
                  <Link
                    href={`/programs/${rec.slug}`}
                    className="rounded-lg bg-terracotta px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-terracotta-dk"
                  >
                    Записаться
                  </Link>
                </div>
              </div>

              {/* Blog articles */}
              <div>
                <h3 className="font-heading text-xl font-semibold text-graphite">
                  Полезные статьи для вас
                </h3>
                <div className="mt-3 space-y-2">
                  {articles.map((a) => (
                    <Link
                      key={a.slug}
                      href={`/blog/${a.slug}`}
                      className="block rounded-xl bg-sage-light px-5 py-3 text-sm font-medium text-sage transition-colors hover:bg-sage hover:text-white"
                    >
                      {a.title} &rarr;
                    </Link>
                  ))}
                </div>
              </div>

              {/* Agenyz protocol */}
              {(state.concern === "усталость" || state.concern === "стресс") && (
                <div className="rounded-2xl bg-sand p-6">
                  <h3 className="font-heading text-xl font-semibold text-graphite">
                    Протокол нутрицевтики
                  </h3>
                  <p className="mt-2 text-sm text-text-muted">
                    {state.concern === "усталость"
                      ? "Протокол «Энергия и иммунитет»: железо, B-комплекс, CoQ10"
                      : "Протокол «Стресс и сон»: магний, L-теанин, ашваганда"}
                  </p>
                  <Link
                    href="/agenyz/protocols"
                    className="mt-3 inline-block text-sm font-medium text-sage hover:text-sage-dark"
                  >
                    Подробнее &rarr;
                  </Link>
                </div>
              )}

              {/* Club CTA */}
              <div className="rounded-2xl bg-sage p-6 text-center text-white">
                <p className="font-heading text-xl font-semibold">
                  Или вступите в клуб «Целостность»
                </p>
                <p className="mt-2 text-sm text-white/80">
                  Эфиры, архив, комьюнити + скидка 15% на Agenyz
                </p>
                <Link
                  href="/club"
                  className="mt-4 inline-block rounded-lg bg-terracotta px-6 py-2.5 text-sm font-medium transition-colors hover:bg-terracotta-dk"
                >
                  Вступить — 2 490 ₽/мес
                </Link>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Back button */}
      {step !== "q1" && step !== "result" && (
        <button
          onClick={() => setStep(stepOrder[stepIndex - 1])}
          className="mt-6 text-sm text-text-muted transition-colors hover:text-graphite"
        >
          &larr; Назад
        </button>
      )}
    </div>
  );
}

/* ───── Sub-components ───── */

function QuestionLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-heading text-3xl font-semibold text-graphite md:text-4xl">
        {title}
      </h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">{children}</div>
    </div>
  );
}

function OptionCard({
  icon: Icon,
  label,
  desc,
  selected,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  desc?: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-4 rounded-2xl border-2 p-5 text-left transition-all hover:-translate-y-0.5 ${
        selected
          ? "border-sage bg-sage-light shadow-sm"
          : "border-taupe/30 bg-white hover:border-sage/50"
      }`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
          selected ? "bg-sage text-white" : "bg-sage-light text-sage"
        }`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <span className="font-medium text-graphite">{label}</span>
        {desc && <p className="mt-0.5 text-xs text-text-muted">{desc}</p>}
      </div>
    </button>
  );
}
