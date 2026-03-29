import type { Metadata } from "next";
import { Suspense } from "react";
import QuizStepper from "@/components/quiz/QuizStepper";

export const metadata: Metadata = {
  title: "Тест здоровья",
  description:
    "Пройдите тест из 4 вопросов и получите персональные рекомендации по программе, статьям и протоколу нутрицевтики.",
};

export default function QuizPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-cream">
      <Suspense
        fallback={
          <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
            <p className="text-text-muted">Загрузка...</p>
          </div>
        }
      >
        <QuizStepper />
      </Suspense>
    </div>
  );
}
