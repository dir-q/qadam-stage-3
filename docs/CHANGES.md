# Изменения QADAM 0.2.0 → 0.3.0

Сравнение выполнено по содержимому исходных файлов с исходным ZIP второго этапа. Пути даны от каталога с package.json. Папки зависимостей и результатов сборки в сравнение не входят.

Добавлены черновики, история сдач, проверка, возврат на доработку, личные счётчики, раздельные режимы demo и live, SQL с RLS и инструкции для пилота. Подключены клиент Supabase и локальная тестовая БД PGlite. Пункты «Как это работает» и «Вопросы» доступны внизу страницы, их ссылки сохранены. В верхней навигации появились «Мои работы» и «Куратор». Ядро Smart Match и 12 двуязычных заданий остались прежними.

## Добавлено (18)

- `.env.example`
- `docs/SUPABASE.md`
- `src/domain/work.ts`
- `src/work/Common.tsx`
- `src/work/Curator.tsx`
- `src/work/Editor.tsx`
- `src/work/Provider.tsx`
- `src/work/Works.tsx`
- `src/work/config.ts`
- `src/work/server.ts`
- `src/work/words.ts`
- `src/work/work.css`
- `supabase/schema.sql`
- `tests/database.mjs`
- `tests/db.test.mjs`
- `tests/dom.mjs`
- `tests/live.test.mjs`
- `tests/work.test.mjs`

## Изменено (20)

- `.gitignore`
- `README.md`
- `docs/ARCHITECTURE.md`
- `docs/CHANGES.md`
- `docs/HACKATHON.md`
- `docs/THIRD-PARTY.txt`
- `docs/UPDATE.md`
- `package-lock.json`
- `package.json`
- `src/App.tsx`
- `src/components/Header.tsx`
- `src/components/Shared.tsx`
- `src/data/catalogCopy.ts`
- `src/data/copy.ts`
- `src/domain/routes.ts`
- `src/domain/storage.ts`
- `src/pages/TaskPage.tsx`
- `tests/ui.test.mjs`
- `vercel.json`
- `vite.config.ts`

## Удалено (0)

Нет файлов.

## Оставлено без изменений (33)

- `docs/RESEARCH.md`
- `index.html`
- `postcss.config.js`
- `src/assets/art/business.webp`
- `src/assets/art/city.webp`
- `src/assets/art/design.webp`
- `src/assets/art/eco.webp`
- `src/assets/art/education.svg`
- `src/assets/art/engineering.svg`
- `src/assets/art/media.webp`
- `src/assets/art/oral-1280.webp`
- `src/assets/art/oral-640.webp`
- `src/assets/art/tech.webp`
- `src/assets/qadam.svg`
- `src/catalog.css`
- `src/components/Panels.tsx`
- `src/components/Trial.tsx`
- `src/data/art.ts`
- `src/data/tasks.ts`
- `src/domain/catalog.ts`
- `src/domain/match.ts`
- `src/domain/model.ts`
- `src/domain/safety.ts`
- `src/fonts.css`
- `src/main.tsx`
- `src/pages/Catalog.tsx`
- `src/pages/Home.tsx`
- `src/pages/Onboarding.tsx`
- `src/pages/Results.tsx`
- `src/styles.css`
- `tailwind.config.js`
- `tests/domain.test.mjs`
- `tsconfig.json`
