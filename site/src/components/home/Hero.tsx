"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream px-6 py-16 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 md:flex-row md:gap-16">
        {/* Photo blob */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative flex-shrink-0"
        >
          <div
            className="flex h-72 w-72 items-center justify-center bg-sage-light text-sage md:h-96 md:w-96"
            style={{
              clipPath:
                "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
            }}
          >
            <span className="text-center text-sm font-medium">
              Фото Елены
              <br />
              (placeholder)
            </span>
          </div>
        </motion.div>

        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-xl text-center md:text-left"
        >
          <h1 className="font-heading text-4xl font-semibold leading-tight text-graphite md:text-5xl lg:text-[52px]">
            Верните здоровье —<br />
            без лекарств
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">
            Интегративный подход: остеопатия&nbsp;+ гипнотерапия&nbsp;+
            нутрициология. Работаю с&nbsp;первопричиной, а&nbsp;не
            с&nbsp;симптомами.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/quiz"
              className="rounded-lg bg-terracotta px-7 py-3.5 text-center font-medium text-white transition-colors hover:bg-terracotta-dk"
            >
              Начать моё восстановление
            </Link>
            <Link
              href="/quiz"
              className="rounded-lg border-2 border-sage px-7 py-3.5 text-center font-medium text-sage transition-colors hover:bg-sage hover:text-white"
            >
              Пройти тест
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative SVG wave */}
      <div className="absolute -bottom-1 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 30C240 50 480 10 720 30C960 50 1200 10 1440 30V60H0V30Z"
            className="fill-sage-light"
          />
        </svg>
      </div>
    </section>
  );
}
