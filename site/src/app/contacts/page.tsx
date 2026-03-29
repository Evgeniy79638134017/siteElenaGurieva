"use client";

import { useState } from "react";
import Link from "next/link";
import { Send, Bot, Mail } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const contacts = [
  {
    icon: Send,
    title: "Telegram",
    desc: "Личные сообщения и канал",
    href: "https://t.me/elena_gureva",
    label: "@elena_gureva",
  },
  {
    icon: Bot,
    title: "Telegram-бот",
    desc: "Запись на гипнотерапию онлайн",
    href: "https://t.me/elena_gureva_bot",
    label: "Записаться",
  },
  {
    icon: Mail,
    title: "Email",
    desc: "Для деловых предложений",
    href: "mailto:info@elenagureva.ru",
    label: "info@elenagureva.ru",
  },
];

const faqs = [
  {
    q: "Как записаться на приём?",
    a: "Остеопатия (офлайн, Москва) — через Telegram. Гипнотерапия (онлайн, весь мир) — через Telegram-бот или форму на сайте.",
  },
  {
    q: "Сколько стоит приём?",
    a: "Остеопатия: 10 000–15 000 ₽ за сеанс. Гипнотерапия: от 5 000 ₽ за сессию онлайн. Программы и марафоны: от 990 ₽.",
  },
  {
    q: "Можно ли онлайн?",
    a: "Гипнотерапия, нутрициология, психосоматика — да, полностью онлайн через видеосвязь. Остеопатия — только офлайн в Москве.",
  },
  {
    q: "Сколько сеансов нужно?",
    a: "Младенцы: 1-2 сеанса. Взрослые: 2-4 сеанса. Гипнотерапия: 4-8 сессий. Зависит от проблемы — обсудим на первой встрече.",
  },
  {
    q: "Есть ли скидки?",
    a: "Да: многодетные семьи, врачи, дети-инвалиды. Участники клуба «Целостность» получают 15% скидку на Agenyz.",
  },
  {
    q: "Работаете ли вы с детьми?",
    a: "Да, остеопатия для младенцев (0-12 мес) и подростков (12-15 лет). Гипнотерапия для детей — через работу с мамой.",
  },
];

export default function ContactsPage() {
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) return;
    setSubmitted(true);
  }

  return (
    <>
      {/* Contact cards */}
      <SectionWrapper className="bg-cream">
        <h1 className="text-center font-heading text-4xl font-semibold text-graphite md:text-5xl">
          Контакты
        </h1>
        <p className="mt-3 text-center text-text-muted">
          Выберите удобный способ связи
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {contacts.map(({ icon: Icon, title, desc, href, label }) => (
            <a
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3 rounded-2xl bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-light text-sage transition-colors group-hover:bg-sage group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>
              <span className="font-medium text-graphite">{title}</span>
              <span className="text-xs text-text-muted">{desc}</span>
              <span className="text-sm font-medium text-sage">{label}</span>
            </a>
          ))}
        </div>
      </SectionWrapper>

      {/* Contact form */}
      <SectionWrapper className="bg-sage-light">
        <div className="mx-auto max-w-lg">
          <h2 className="text-center font-heading text-3xl font-semibold text-graphite">
            Написать сообщение
          </h2>

          {submitted ? (
            <div className="mt-8 rounded-2xl bg-white p-8 text-center shadow-sm">
              <p className="font-heading text-2xl font-semibold text-sage">
                Спасибо!
              </p>
              <p className="mt-2 text-text-muted">
                Ваше сообщение отправлено. Я отвечу в течение 24 часов.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-graphite">
                  Имя
                </label>
                <Input id="name" placeholder="Ваше имя" className="mt-1 bg-white" required />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-graphite">
                  Email
                </label>
                <Input id="email" type="email" placeholder="email@example.com" className="mt-1 bg-white" required />
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium text-graphite">
                  Сообщение
                </label>
                <Textarea id="message" placeholder="Опишите вашу ситуацию..." rows={4} className="mt-1 bg-white" required />
              </div>

              {/* PD consent checkbox (152-ФЗ) */}
              <div className="flex items-start gap-3">
                <Checkbox
                  id="consent"
                  checked={consent}
                  onCheckedChange={(v) => setConsent(v === true)}
                  className="mt-0.5"
                />
                <label htmlFor="consent" className="text-xs leading-relaxed text-text-muted">
                  Я даю согласие на обработку персональных данных в соответствии
                  с{" "}
                  <Link href="/privacy" className="text-sage underline">
                    Политикой обработки ПДн
                  </Link>
                </label>
              </div>

              <button
                type="submit"
                disabled={!consent}
                className="w-full rounded-lg bg-terracotta px-6 py-3 font-medium text-white transition-colors hover:bg-terracotta-dk disabled:cursor-not-allowed disabled:opacity-50"
              >
                Отправить
              </button>
            </form>
          )}
        </div>
      </SectionWrapper>

      {/* FAQ */}
      <SectionWrapper className="bg-cream">
        <h2 className="text-center font-heading text-3xl font-semibold text-graphite md:text-4xl">
          Частые вопросы
        </h2>

        <div className="mx-auto mt-8 max-w-2xl">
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
      </SectionWrapper>
    </>
  );
}
