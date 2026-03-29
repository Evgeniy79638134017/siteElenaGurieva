"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navLinks = [
  { href: "/programs", label: "Программы" },
  { href: "/club", label: "Клуб" },
  { href: "/blog", label: "Блог" },
  { href: "/about", label: "Обо мне" },
  { href: "/agenyz", label: "Agenyz" },
  { href: "/contacts", label: "Контакты" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-taupe/30 bg-cream/80 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="font-heading text-xl font-semibold text-graphite transition-colors hover:text-sage"
        >
          Елена Гурева
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Основная навигация">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={`relative px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "font-medium text-sage"
                    : "text-graphite/70 hover:text-graphite"
                }`}
              >
                {label}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-sage" />
                )}
              </Link>
            );
          })}

          <Link
            href="/club"
            className="ml-4 rounded-lg bg-terracotta px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-terracotta-dk"
          >
            Вступить в клуб
          </Link>
        </nav>

        {/* Mobile burger */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="rounded-lg p-2 text-graphite transition-colors hover:bg-sage-light md:hidden"
            aria-label="Открыть меню"
          >
            <Menu className="h-6 w-6" />
          </SheetTrigger>

          <SheetContent side="right" className="w-72 bg-cream p-0">
            <div className="flex h-full flex-col">
              {/* Mobile header */}
              <div className="flex items-center justify-between border-b border-taupe/30 px-6 py-4">
                <span className="font-heading text-lg font-semibold text-graphite">
                  Меню
                </span>
              </div>

              {/* Mobile links */}
              <nav className="flex flex-1 flex-col gap-1 px-4 py-4" aria-label="Мобильная навигация">
                {navLinks.map(({ href, label }) => {
                  const isActive = pathname === href || pathname.startsWith(href + "/");
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setOpen(false)}
                      className={`rounded-lg px-4 py-3 text-base transition-colors ${
                        isActive
                          ? "bg-sage-light font-medium text-sage"
                          : "text-graphite hover:bg-sage-light/50"
                      }`}
                    >
                      {label}
                    </Link>
                  );
                })}
              </nav>

              {/* Mobile CTA */}
              <div className="border-t border-taupe/30 px-4 py-4">
                <Link
                  href="/club"
                  onClick={() => setOpen(false)}
                  className="block rounded-lg bg-terracotta px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-terracotta-dk"
                >
                  Вступить в клуб
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
