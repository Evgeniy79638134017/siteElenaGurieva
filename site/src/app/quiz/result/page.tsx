import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Результаты теста",
  description: "Ваши персональные рекомендации на основе результатов теста.",
};

export default function QuizResultPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 text-center">
      <h1 className="font-heading text-4xl font-semibold text-graphite">
        Результаты теста
      </h1>
      <p className="mt-4 text-text-muted">
        Для получения персональных рекомендаций, пожалуйста, пройдите тест.
      </p>
      <Link
        href="/quiz"
        className="mt-6 inline-block rounded-lg bg-terracotta px-6 py-3 font-medium text-white transition-colors hover:bg-terracotta-dk"
      >
        Пройти тест
      </Link>
    </div>
  );
}
