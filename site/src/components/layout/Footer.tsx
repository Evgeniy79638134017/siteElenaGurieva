import Link from "next/link";
import { Send, CirclePlay } from "lucide-react";

const navLinks = [
  { href: "/programs", label: "Программы" },
  { href: "/club", label: "Клуб" },
  { href: "/blog", label: "Блог" },
  { href: "/about", label: "Обо мне" },
  { href: "/cases", label: "Результаты" },
  { href: "/contacts", label: "Контакты" },
];

const legalLinks = [
  { href: "/privacy", label: "Политика обработки ПДн" },
  { href: "/terms", label: "Пользовательское соглашение" },
];

export default function Footer() {
  return (
    <footer className="bg-graphite text-cream">
      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Main grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Column 1: Navigation */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold">
              Навигация
            </h3>
            <nav className="flex flex-col gap-2" aria-label="Навигация в подвале">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm text-cream/70 transition-colors hover:text-cream"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 2: Contacts */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold">
              Контакты
            </h3>
            <div className="flex flex-col gap-3 text-sm text-cream/70">
              <a
                href="https://t.me/elena_gureva"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-cream"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Telegram
              </a>
              <a
                href="https://youtube.com/@elena_gureva"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-cream"
              >
                <CirclePlay className="h-4 w-4" aria-hidden="true" />
                YouTube
              </a>
              <a
                href="mailto:info@elenagureva.ru"
                className="transition-colors hover:text-cream"
              >
                info@elenagureva.ru
              </a>
            </div>
          </div>

          {/* Column 3: Club + Agenyz */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold">
              Клуб и Agenyz
            </h3>
            <div className="flex flex-col gap-3 text-sm text-cream/70">
              <Link
                href="/club"
                className="transition-colors hover:text-cream"
              >
                Клуб «Целостность» — 2 490 ₽/мес
              </Link>
              <Link
                href="/agenyz"
                className="transition-colors hover:text-cream"
              >
                Нутрицевтика Agenyz
              </Link>
              <p className="text-cream/50">
                Скидка 15% на Agenyz для участников клуба
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-cream/10" />

        {/* Legal links */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-hint">
          {legalLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="transition-colors hover:text-cream/70"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mt-4 text-xs leading-relaxed text-hint/70">
          Информация на сайте носит образовательный характер и не является
          медицинской рекомендацией. Имеются противопоказания. Необходима
          консультация специалиста. ФЗ-38 «О рекламе», ФЗ-323 «Об основах
          охраны здоровья граждан в Российской Федерации».
        </p>

        {/* Copyright */}
        <p className="mt-4 text-xs text-hint/50">
          &copy; {new Date().getFullYear()} Елена Гурева. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
