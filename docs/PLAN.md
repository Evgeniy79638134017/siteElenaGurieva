# PLAN.md v3 — Обновлённый план реализации

> v3: Next.js 15, Tailwind v4, 152-ФЗ (локализация ПДн), WCAG 2.2, INP, маркировка рекламы, юридические страницы (март 2026).
> v2: квиз-воронка, trust bar, протоколы Agenyz, гибрид с Gurucan, E-E-A-T, product ladder.

> Правило: после каждого этапа → проверить в браузере → `git commit` → `/compact` → следующий этап.

---

## Этап 0: Инициализация проекта (~20 мин)

### Промпт:
```
Прочитай CLAUDE.md и docs/ARCHITECTURE.md. Создай проект:

1. Next.js 15 (App Router) + React 19 + TypeScript (strict)
2. Tailwind CSS v4 (CSS-first конфиг через @theme в globals.css, БЕЗ tailwind.config.js)
3. shadcn/ui init (Tailwind v4 mode) + компоненты: Button, Card, Dialog, Accordion, Badge, Tabs, Input, Textarea, Sheet, Progress, Checkbox
4. Установи: framer-motion, lucide-react, @supabase/supabase-js, @supabase/ssr, zod
5. Подключи шрифты через next/font/google: Cormorant Garamond (400,500,600), DM Sans (400,500,600), Caveat (400)
   Subset: latin + cyrillic (обязательно!)
6. globals.css: @theme { палитра из CLAUDE.md (sage, terracotta, graphite, cream, sand, taupe), fontFamily }
7. Alias @ → src/ в tsconfig.json
8. Заглушки для 9 страниц + quiz + privacy + terms из ARCHITECTURE.md
9. layout.tsx с placeholder Header/Footer
10. `npm run dev --turbopack` — проверить

Шрифты: Cormorant Garamond для .font-heading, DM Sans для .font-body, Caveat для .font-accent.
НЕ используй Inter. НЕ используй синий как основной цвет.
```

### git commit: `feat: initialize project with Next.js 15, Tailwind v4, updated palette`

---

## Этап 1: Header + Footer + Layout (~1 час)

### Промпт:
```
Создай Header, Footer и SectionWrapper. Палитра из CLAUDE.md (шалфей + терракот + крем).

Header:
- Логотип (текст: имя) слева, цвет graphite
- Навигация: Программы, Клуб, Блог, Обо мне, Agenyz, Контакты
- Desktop: горизонтальная. Mobile: Sheet бургер-меню
- CTA «Вступить в клуб» справа — терракот (#C67A5C), скруглённый
- Sticky при скролле: backdrop-blur-md + border-bottom taupe
- Активная страница: подчёркивание sage

Footer (3 колонки):
- Навигация | Контакты (Telegram, email) | Клуб + Agenyz
- Социальные ссылки: Telegram, YouTube (Lucide-иконки, с aria-label!)
- Ссылки: «Политика обработки ПДн» (/privacy) | «Пользовательское соглашение» (/terms)
- Disclaimer: «Информация носит образовательный характер и не является медицинской рекомендацией. Имеются противопоказания. Проконсультируйтесь с врачом. ФЗ-38, ФЗ-323.» — мелкий серый текст (#94A39C)
- Фон: graphite (#2D3B36), текст cream (#F5F2EE)

SectionWrapper.tsx:
- Framer Motion: fade-in + translateY(20px→0), duration 0.5s
- viewport={{ once: true, margin: "-50px" }}
- Передаёт className для фонового цвета секции

Mobile-first. Тёплая, не клиническая эстетика.
```

### git commit: `feat: add Header, Footer, SectionWrapper with sage palette`

---

## Этап 2: Главная страница (~3 часа)

### Промпт:
```
Сверстай главную. Используй wireframe из ARCHITECTURE.md. 9 секций.

1. HERO (переработан по конкурентному анализу):
   Фото-placeholder в blob-маске (clip-path organic shape) слева.
   Справа:
   - Заголовок Cormorant: «Верните здоровье — без лекарств»
   - Подзаголовок DM Sans (text-muted): «Интегративный подход: остеопатия + гипнотерапия + нутрициология. Работаю с первопричиной, а не с симптомами.»
   - Два CTA: «Начать моё восстановление» (терракот, solid) + «Пройти тест» (sage, outline)
   Фон: cream. НЕ центрировать всё — ассиметричный layout.

2. TRUST BAR (новое!):
   Горизонтальная полоса, фон sage-light (#E8F0EC).
   5 бейджей в ряд: «30+ лет опыта» | «К.м.н.» | «16 лет преподавания» | «Невролог высш. кат.» | «5000+ пациентов»
   Lucide-иконки: Award, GraduationCap, BookOpen, Stethoscope, Users

3. КВИЗ-ВИДЖЕТ (мини-версия, 1 вопрос → CTA):
   Фон: sand (#EDE6DC). Заголовок Cormorant: «Что вас беспокоит?»
   4 варианта-карточки (кликабельные): Боли | Стресс | Малыш | Усталость
   Клик → ведёт на /quiz с pre-selected ответом

4. КОМУ Я ПОМОГАЮ: 4 карточки (Lucide: Baby, Heart, Apple, Leaf)
   Фон: cream.

5. ПРОДУКТОВАЯ ЛЕСТНИЦА (новое! — 3 ступени):
   3 карточки в ряд (горизонтальные стрелки между ними):
   «Марафон от 990₽» → «Программа от 9 900₽» → «Клуб 2 490₽/мес»
   Фон: sage-light.

6. БЛИЖАЙШАЯ ПРОГРАММА + CountdownTimer
   Фон: sage (#4A7C6F), текст белый. Таймер терракот.

7. КЕЙСЫ: 3 карточки. Swiper на мобильном.
   Цитаты Caveat. [Все кейсы →]

8. ФИЛОСОФИЯ: цитата Caveat крупно + 3 принципа.

9. КЛУБ CTA: баннер, песочный фон. «+ скидка 15% на Agenyz для участников»

10. БЛОГ-ПРЕВЬЮ: 3 последние статьи, карточки. [Читать блог →]

Scroll-triggered анимации. Mobile-first. Ассиметричные layouts — не всё по центру.
```

### git commit: `feat: build homepage with quiz, trust bar, product ladder`

---

## Этап 3: Статические страницы (~2 часа)

### Промпт:
```
Создай 4 страницы. Палитра и wireframes из CLAUDE.md и ARCHITECTURE.md.

1. /about — «Обо мне» (E-E-A-T фокус):
   - Hero с профессиональным фото-placeholder
   - Заголовок: не «Обо мне», а «Врач, который слышит тело» (трансформационный)
   - Timeline вертикальный (5 точек)
   - Регалии: 6 бейджей с Lucide-иконками
   - Философия: 4 принципа развёрнуто
   - Блок дипломов/сертификатов (placeholder для фото)
   - Цитата: «Интегративный врач — прообраз семейного врача будущего»
   - Schema.org JSON-LD: Physician

2. /cases — «Результаты»:
   - Фильтры: Все | Младенцы | Взрослые | Дети
   - 5+ карточек-кейсов: тег, проблема, решение, результат, цитата Caveat, кол-во сеансов
   - Disclaimer: «Каждый случай индивидуален»

3. /agenyz — «Нутрициологическая поддержка»:
   - Hero: «Рекомендую как врач, не как продавец»
   - 3 блока «почему»
   - ПРОТОКОЛЫ: 4 карточки (Стресс/Гормоны/ЖКТ/Энергия) — каждый со списком продуктов, описанием, ссылкой
   - Бейдж «Участники клуба: скидка 15%»
   - CTA: каталог Agenyz + марафон «Нутриенты жизни»

4. /contacts:
   - 3 карточки контактов (Telegram, бот, email)
   - Форма (zod-валидация) + чекбокс согласия на обработку ПДн (обязательный, 152-ФЗ)
   - FAQ аккордеон

5. /privacy — «Политика обработки персональных данных» (152-ФЗ):
   - Оператор ПДн, цели обработки, перечень данных, сроки хранения, права субъекта
   - Без дизайна — простой текстовый документ с prose-типографикой

6. /terms — «Пользовательское соглашение»:
   - Условия использования сайта, ограничение ответственности

SEO metadata + OG теги для каждой.
```

### git commit: `feat: add About (E-E-A-T), Cases, Agenyz with protocols, Contacts`

---

## Этап 4: Квиз-воронка (~1.5 часа)

### Промпт:
```
Создай полноценный квиз (/quiz). Модель из ARCHITECTURE.md.

1. Полноэкранный stepper: 4 вопроса + email-capture + результат
2. Progress bar сверху (sage)
3. Вопросы как карточки с иконками (кликабельные, не radio buttons)
4. Плавные transitions между шагами (Framer Motion)
5. Email-capture: «Куда отправить персональные рекомендации?» + имя + email + чекбокс ПДн (152-ФЗ)
6. Результат (/quiz/result): персональная страница с:
   - «Вам подойдёт: [программа]» — карточка с ценой и CTA
   - 2-3 статьи из блога по теме
   - Протокол Agenyz (если релевантно)
   - CTA: «Записаться» / «Вступить в клуб»
7. Сохранить результат в Supabase (quiz_results) — пока мок

Дизайн: чистый, полноэкранный, фон cream. Кнопки sage/терракот.
Mobile-first — квиз должен быть идеальным на телефоне.
```

### git commit: `feat: add quiz funnel with personalized results`

---

## Этап 5: Блог (~2 часа)

### Промпт:
```
Создай блог с SEO-фокусом. Данные пока в локальном JSON.

1. 5 статей из SEO-плана (ARCHITECTURE.md):
   - «Психосоматика: что это такое простыми словами» (psychosomatics)
   - «Почему младенец плачет: 5 причин из остеопатии» (moms)
   - «Гипноз и гипнотерапия: мифы и реальность» (hypnotherapy)
   - «Психосоматика болей в спине» (psychosomatics)
   - «Дефицит магния у женщин» (nutrition)

2. /blog: табы-фильтры, сетка карточек, пагинация
3. /blog/[slug]: статья с:
   - Автор (фото-placeholder, имя, должность, стаж) — E-E-A-T!
   - Дата публикации
   - Содержание с prose-типографикой (Tailwind @tailwindcss/typography)
   - Sidebar: «Другие статьи» (3 шт)
   - CTA внизу: квиз или клуб
   - Schema.org: MedicalWebPage + Article

4. generateMetadata для каждой статьи
5. sitemap.xml включает все статьи
```

### git commit: `feat: add SEO-optimized blog with E-E-A-T signals`

---

## Этап 6: Каталог программ (~2 часа)

### Промпт:
```
Создай каталог программ и страницы.

1. Данные: 4 программы из продуктовой лестницы (ARCHITECTURE.md)
   + мини-марафон (входной продукт 990₽)

2. /programs: табы (Все | Для мам | Психосоматика | Питание)
   Карточки: статус-badge, тип, название, цена, даты, CTA
   Баннер клуба внизу

3. /programs/[slug]: hero + для кого + что входит (Accordion) +
   результат + об эксперте (E-E-A-T мини-блок) + цена +
   CTA «Записаться» + FAQ
   Кнопка ведёт на Gurucan (или Telegram-бот на старте)

SEO metadata. Цены из продуктовой лестницы.
```

### git commit: `feat: add programs catalog with product ladder pricing`

---

## Этап 7: Клуб «Целостность» (~1.5 часа)

### Промпт:
```
Создай продающую страницу клуба /club.

1. Hero: «Клуб "Целостность"» + подзаголовок
2. Что входит: 6 карточек (2 эфира, архив, чат, мини-курсы, скидки, приоритет)
3. КЛЮЧЕВОЕ: «Скидка 15% на всю линейку Agenyz» — выделить особо
4. Тарифная карточка: 2 490 ₽/мес | 24 900 ₽/год (скидка ~17%)
   Два варианта рядом, годовой выделен как «Выгодно»
5. «Для кого»: 4 пункта
6. Отзывы: 3 placeholder-карточки
7. FAQ: 6 вопросов
8. Финальный CTA + гарантия «Отменить можно в любой момент»

Кнопка «Вступить» ведёт на Gurucan.
Тон: ценность, не давление. «Пространство для тех, кто выбирает целостный подход»
```

### git commit: `feat: add club landing with dual pricing and Agenyz discount`

---

## Этап 8: БД + финализация (~3 часа)

### Промпт:
```
Подключи базу данных и финализируй. ВНИМАНИЕ: 152-ФЗ!

1. БД для контента (Supabase ИЛИ self-hosted):
   - Supabase клиент (client.ts, server.ts)
   - Перенеси блог из JSON в Supabase (blog_posts)

2. БД для ПДн (⚠️ ТОЛЬКО на РФ-сервере, 152-ФЗ):
   - quiz_results, email_subscribers, contact_submissions, consent_logs
   - RLS включить на ВСЕХ таблицах
   - Индексы на email-полях для производительности RLS

3. API routes:
   - /api/quiz/submit — сохранить результат + подписать + записать consent_log
   - /api/contact — обработать форму + записать consent_log
   - Rate limiting на все API routes
   - Валидация zod на клиенте И сервере

4. SEO финализация:
   - sitemap.xml (все страницы + блог + программы + privacy + terms)
   - robots.txt
   - JSON-LD: Physician, Article, FAQPage, MedicalWebPage, MedicalCondition
   - OG-изображения
   - Canonical URLs

5. Безопасность:
   - .env.local в .gitignore
   - service_role ключ ТОЛЬКО на сервере, НИКОГДА на клиенте
   - CSRF-защита на API routes

6. Яндекс.Метрика + цели:
   - Прохождение квиза
   - Клик «Записаться» на программу
   - Клик «Вступить в клуб»
   - Отправка формы контактов

7. Core Web Vitals:
   - LCP ≤ 2.5 сек (проверить hero + изображения)
   - INP ≤ 200 мс (минимум клиентского JS)
   - CLS ≤ 0.1 (все изображения с width/height)
   - Lighthouse: Performance > 90, Accessibility > 95, SEO > 95

8. Доступность (WCAG 2.2 AA):
   - Проверить через MCP a11y (test_accessibility)
   - Контрастность через MCP a11y (check_color_contrast)
   - Focus management: sticky header не скрывает фокус
   - Skip-to-content ссылка
   - aria-label на иконках-ссылках

9. Тестирование:
   - Playwright: проверить квиз-воронку, навигацию, формы
   - Lighthouse MCP: run_audit на каждой странице
   - iPhone, Android, Desktop
```

### git commit: `feat: integrate DB, SEO, analytics, 152-FZ compliance — launch ready`

---

## Параллельно: Настройка Gurucan (вне кода)

Эти шаги делаются руками в интерфейсе Gurucan (7 490 ₽/мес тариф «Эксперт»):

1. Создать аккаунт на gurucan.ru
2. Настроить мембершип «Клуб Целостность» (2 490 ₽/мес, 24 900 ₽/год)
3. Создать программы (марафоны и курсы) — контент загружается сюда
4. Подключить CloudPayments для рекуррентных платежей
5. Настроить push-уведомления
6. Связать домен (club.example.ru или ссылка из кнопок сайта)

---

## Общий таймлайн

| Этап | Время | Результат |
|------|-------|-----------|
| 0. Инициализация | 20 мин | Next.js 15 + Tailwind v4 + шрифты |
| 1. Layout | 1 час | Header + Footer (с ПДн-ссылками) + анимации |
| 2. Главная | 3 часа | Hero + квиз + trust bar + лестница |
| 3. Статика | 2.5 часа | 4 страницы + протоколы + privacy + terms |
| 4. Квиз | 1.5 часа | Квиз-воронка + чекбокс ПДн |
| 5. Блог | 2 часа | SEO-блог + E-E-A-T + reviewedBy |
| 6. Программы | 2 часа | Каталог + product ladder |
| 7. Клуб | 1.5 часа | Продающая + Agenyz-скидка |
| 8. Финал | 3.5 часа | БД (152-ФЗ) + SEO + CWV + WCAG + аналитика |
| **ИТОГО** | **~17-18 часов** | **Полная платформа** |

**+ Gurucan**: ~3-4 часа настройки параллельно.
**+ РФ-сервер**: ~2 часа настройки Yandex Cloud / Selectel для ПДн.
**При 2-3 часах/день = ~1 неделя** до рабочего сайта.

---

## Чеклист перед запуском (v3)

### Юридическое соответствие
- [ ] 152-ФЗ: ПДн хранятся на РФ-сервере
- [ ] 152-ФЗ: Политика обработки ПДн опубликована (/privacy)
- [ ] 152-ФЗ: Чекбокс согласия на всех формах (квиз, контакты, подписка)
- [ ] 152-ФЗ: Consent_logs записывают все согласия
- [ ] 152-ФЗ: Уведомление Роскомнадзора подано
- [ ] ФЗ-38: Disclaimer «Имеются противопоказания» на каждой странице
- [ ] ФЗ-38: Маркировка рекламных материалов (если применимо)
- [ ] ФЗ-323: Сведения о лицензии, перечень услуг

### Технический SEO
- [ ] sitemap.xml генерируется автоматически
- [ ] robots.txt корректен
- [ ] JSON-LD: Physician, MedicalWebPage, Article на каждой странице
- [ ] Canonical URLs установлены
- [ ] OG-теги с изображениями

### Core Web Vitals
- [ ] LCP ≤ 2.5 сек (Lighthouse MCP)
- [ ] INP ≤ 200 мс
- [ ] CLS ≤ 0.1
- [ ] Lighthouse Performance > 90

### Доступность (WCAG 2.2 AA)
- [ ] a11y MCP: test_accessibility пройден
- [ ] Контрастность: check_color_contrast пройден
- [ ] Keyboard navigation работает
- [ ] Skip-to-content ссылка
- [ ] aria-label на иконках

### Безопасность
- [ ] RLS включён на всех таблицах
- [ ] Rate limiting на API routes
- [ ] service_role ключ только на сервере
- [ ] .env.local в .gitignore
