import type { Metadata } from "next";
import Link from "next/link";
import {
  Video,
  Archive,
  MessageCircle,
  BookOpen,
  Percent,
  Star,
  CheckCircle,
  ShieldCheck,
} from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Клуб «Целостность»",
  description:
    "Ежемесячные live-эфиры, архив материалов, закрытый чат, мини-курсы, приоритетная запись и скидка 15% на Agenyz. От 2 490 ₽/мес.",
};

const features = [
  {
    icon: Video,
    title: "2 live-эфира в месяц",
    desc: "Разборы тем: психосоматика, остеопатия, нутрициология. Можно задать вопрос в прямом эфире",
  },
  {
    icon: Archive,
    title: "Архив всех материалов",
    desc: "Записи эфиров, гайды, чеклисты, протоколы — доступны с первого дня подписки",
  },
  {
    icon: MessageCircle,
    title: "Закрытый чат",
    desc: "Комьюнити единомышленниц. Поддержка, обмен опытом, ответы на вопросы",
  },
  {
    icon: BookOpen,
    title: "Мини-курсы",
    desc: "Эксклюзивные материалы только для участников клуба — каждый месяц новая тема",
  },
  {
    icon: Percent,
    title: "Скидка 15% на Agenyz",
    desc: "На всю линейку нутрицевтики. Экономия окупает подписку уже при первом заказе",
  },
  {
    icon: Star,
    title: "Приоритетная запись",
    desc: "На все программы и индивидуальные консультации — раньше остальных",
  },
];

const forWhom = [
  "Тем, кто хочет системно заботиться о здоровье, а не «тушить пожары»",
  "Мамам, которым нужна постоянная поддержка и экспертные знания",
  "Тем, кто прошёл программу и хочет продолжать развиваться",
  "Тем, кто ценит комьюнити и обмен опытом с единомышленницами",
];

const testimonials = [
  {
    name: "Анна М.",
    text: "Клуб стал для меня точкой опоры. Каждый эфир — как глоток свежего воздуха. А скидка на Agenyz окупает подписку полностью.",
  },
  {
    name: "Мария К.",
    text: "Я пришла после марафона и осталась. Чат — это невероятная поддержка. Здесь понимают без объяснений.",
  },
  {
    name: "Елена С.",
    text: "Впервые чувствую, что врач говорит со мной как с человеком, а не как с диагнозом. Спасибо за этот формат.",
  },
];

const faqs = [
  {
    q: "Как устроен клуб?",
    a: "Клуб работает на платформе Gurucan — мобильное приложение + веб-версия. После оплаты вы получаете доступ ко всем материалам, эфирам и чату.",
  },
  {
    q: "Можно ли отменить подписку?",
    a: "Да, отменить можно в любой момент — без штрафов, без вопросов. Доступ сохраняется до конца оплаченного периода.",
  },
  {
    q: "Чем годовая подписка лучше помесячной?",
    a: "Годовая подписка — 24 900 ₽ вместо 29 880 ₽ (12 × 2 490). Экономия ~17%, плюс вы фиксируете цену на год.",
  },
  {
    q: "Как работает скидка на Agenyz?",
    a: "После вступления в клуб вы получаете промокод на скидку 15% на весь каталог Agenyz. Промокод действует пока вы участник клуба.",
  },
  {
    q: "Я пропустила эфир — будет запись?",
    a: "Да, все эфиры записываются и доступны в архиве в течение 24 часов. Смотрите в удобное время.",
  },
  {
    q: "Подходит ли клуб для начинающих?",
    a: "Да. Материалы рассчитаны на разный уровень. Начните с архива — там есть вводные гайды по каждой теме.",
  },
];

export default function ClubPage() {
  return (
    <>
      {/* Hero */}
      <SectionWrapper className="bg-cream">
        <div className="mx-auto max-w-2xl text-center">
          <Badge className="bg-sage text-white">Сообщество</Badge>
          <h1 className="mt-4 font-heading text-4xl font-semibold text-graphite md:text-5xl">
            Клуб «Целостность»
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">
            Пространство для тех, кто выбирает целостный подход к&nbsp;здоровью.
            Знания, поддержка и&nbsp;комьюнити&nbsp;&mdash; каждый месяц.
          </p>
        </div>
      </SectionWrapper>

      {/* Features */}
      <SectionWrapper className="bg-sage-light">
        <h2 className="text-center font-heading text-3xl font-semibold text-graphite">
          Что входит
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl bg-white p-6 shadow-sm"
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

      {/* Agenyz discount highlight */}
      <SectionWrapper className="bg-terracotta text-white">
        <div className="text-center">
          <Percent className="mx-auto h-10 w-10 text-white/80" />
          <p className="mt-4 font-heading text-2xl font-semibold md:text-3xl">
            Скидка 15% на всю линейку Agenyz
          </p>
          <p className="mt-3 text-white/80">
            Участники клуба экономят на нутрицевтике. При среднем заказе
            от&nbsp;5 000 ₽ скидка окупает подписку уже в&nbsp;первый месяц.
          </p>
          <Link
            href="/agenyz"
            className="mt-4 inline-block text-sm font-medium text-white/90 underline transition-colors hover:text-white"
          >
            Смотреть каталог Agenyz &rarr;
          </Link>
        </div>
      </SectionWrapper>

      {/* Pricing */}
      <SectionWrapper className="bg-cream">
        <h2 className="text-center font-heading text-3xl font-semibold text-graphite">
          Тарифы
        </h2>

        <div className="mx-auto mt-10 grid max-w-2xl gap-6 md:grid-cols-2">
          {/* Monthly */}
          <div className="rounded-2xl border-2 border-taupe/30 bg-white p-8 text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-text-muted">
              Помесячно
            </p>
            <p className="mt-3 font-heading text-4xl font-semibold text-graphite">
              2 490 <span className="text-lg">₽/мес</span>
            </p>
            <ul className="mt-6 space-y-2 text-left text-sm text-text-muted">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 shrink-0 text-sage" />
                Всё из списка выше
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 shrink-0 text-sage" />
                Отмена в любой момент
              </li>
            </ul>
            <a
              href="https://gurucan.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block rounded-lg border-2 border-sage px-6 py-3 font-medium text-sage transition-colors hover:bg-sage hover:text-white"
            >
              Вступить
            </a>
          </div>

          {/* Annual */}
          <div className="relative rounded-2xl border-2 border-sage bg-white p-8 text-center shadow-md">
            <Badge className="absolute -top-3 right-6 bg-terracotta text-white">
              Выгодно
            </Badge>
            <p className="text-sm font-medium uppercase tracking-wider text-text-muted">
              Годовая подписка
            </p>
            <p className="mt-3 font-heading text-4xl font-semibold text-graphite">
              24 900 <span className="text-lg">₽/год</span>
            </p>
            <p className="mt-1 text-sm text-sage">
              Экономия ~17% (2 075 ₽/мес)
            </p>
            <ul className="mt-6 space-y-2 text-left text-sm text-text-muted">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 shrink-0 text-sage" />
                Всё из списка выше
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 shrink-0 text-sage" />
                Фиксированная цена на год
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 shrink-0 text-sage" />
                Бонус: доступ к вводному мини-курсу
              </li>
            </ul>
            <a
              href="https://gurucan.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block rounded-lg bg-terracotta px-6 py-3 font-medium text-white transition-colors hover:bg-terracotta-dk"
            >
              Вступить на год
            </a>
          </div>
        </div>
      </SectionWrapper>

      {/* For whom */}
      <SectionWrapper className="bg-sage-light">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-center font-heading text-3xl font-semibold text-graphite">
            Для кого
          </h2>
          <ul className="mt-8 space-y-4">
            {forWhom.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                <span className="text-graphite">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>

      {/* Testimonials */}
      <SectionWrapper className="bg-cream">
        <h2 className="text-center font-heading text-3xl font-semibold text-graphite">
          Отзывы участниц
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <p className="font-accent text-lg leading-relaxed text-graphite/80">
                &laquo;{t.text}&raquo;
              </p>
              <p className="mt-4 text-sm font-medium text-sage">{t.name}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-hint">
          Имена изменены по просьбе участниц
        </p>
      </SectionWrapper>

      {/* FAQ */}
      <SectionWrapper className="bg-sage-light">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-center font-heading text-3xl font-semibold text-graphite">
            Частые вопросы
          </h2>
          <div className="mt-8">
            <Accordion>
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-graphite">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-text-muted">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </SectionWrapper>

      {/* Final CTA */}
      <SectionWrapper className="bg-sage text-white">
        <div className="text-center">
          <ShieldCheck className="mx-auto h-10 w-10 text-white/80" />
          <p className="mt-4 font-heading text-2xl font-semibold md:text-3xl">
            Присоединяйтесь к клубу
          </p>
          <p className="mt-3 text-white/80">
            Отменить можно в любой момент. Без штрафов, без вопросов.
          </p>
          <a
            href="https://gurucan.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-lg bg-terracotta px-10 py-4 text-lg font-medium transition-colors hover:bg-terracotta-dk"
          >
            Вступить в клуб — 2 490 ₽/мес
          </a>
        </div>
      </SectionWrapper>
    </>
  );
}
