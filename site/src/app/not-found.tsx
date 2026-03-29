import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24 text-center space-y-6">
      <h1 className="font-heading text-6xl font-semibold text-graphite">404</h1>
      <p className="text-text-muted text-lg">Страница не найдена</p>
      <Link
        href="/"
        className="inline-block bg-sage text-white px-6 py-3 rounded-lg hover:bg-sage-dark transition-colors"
      >
        На главную
      </Link>
    </div>
  );
}
