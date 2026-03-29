import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import QuizWidget from "@/components/home/QuizWidget";
import WhoIHelp from "@/components/home/WhoIHelp";
import ProductLadder from "@/components/home/ProductLadder";
import UpcomingProgram from "@/components/home/UpcomingProgram";
import Cases from "@/components/home/Cases";
import Philosophy from "@/components/home/Philosophy";
import ClubCTA from "@/components/home/ClubCTA";
import BlogPreview from "@/components/home/BlogPreview";

export const metadata: Metadata = {
  title: "Елена Гурева — Интегративный врач",
  description:
    "Верните здоровье — без лекарств. Остеопатия + гипнотерапия + нутрициология. Работаю с первопричиной, а не симптомами. 30+ лет практики, к.м.н.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <QuizWidget />
      <WhoIHelp />
      <ProductLadder />
      <UpcomingProgram />
      <Cases />
      <Philosophy />
      <ClubCTA />
      <BlogPreview />
    </>
  );
}
