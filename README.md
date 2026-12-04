# Interactive Engineering Portfolio — Влад (`@VedaGithb`)

> **Live Showcase:** [https://vedagithb.github.io/portfolio/](https://vedagithb.github.io/portfolio/)

Интерактивный сайт-визитка и архитектурный разбор трёх основных fullstack-проектов с живыми симуляторами прямо в браузере.

---

## AI-Assisted Engineering (Создано при помощи агентного ИИ)

Этот проект намеренно разработан в связке с агентным ИИ как демонстрация **AI-directed engineering** — когда ИИ используется не для генерации однотипных шаблонов, а как управляемый инструмент под жёсткими архитектурными ограничениями:

1. **Аудит реального кода проектов:** перед проектированием агент изучил исходники всех трёх репозиториев (`init.sql`, `SessionController.js`, `decisions.md`, `k6-stress-test.js`), поэтому все метрики, пороги и сценарии на сайте соответствуют коду.
2. **Анти-шаблонная дизайн-система:** жёсткий запрет на карточные сетки, скруглённые блоки, эмодзи и неоновые градиенты. Структура построена на швейцарско-редакционной тёмной сетке (`#0A0A0B`), 1px-разделителях и типографике `Onest` + `JetBrains Mono`.
3. **Интерактивные стенды вместо статичных скриншотов:**
   - **01 · TicketFlow** — симулятор конкурентного Flash Sale на 24 одновременных запроса, сортировка `ORDER BY id FOR UPDATE`, проверка `Idempotency-Key` в Redis и лог транзакций.
   - **02 · VedaLearn LMS** — каталог реальных курсов из `init.sql`, переключатель масштаба шрифта плеера и трекинг прогресса.
   - **03 · FOCUS.** — рабочий SVG Pomodoro-таймер с переключением `Focus / Break` и динамическим пересчётом рангов MongoDB (`Новичок` → `Фокусник` → `Мастер фокуса`).
4. **Строгая типизация и браузерная верификация:** `TypeScript` в `strict`-режиме (`noUncheckedIndexedAccess`, `noUnusedLocals`), проверка десктопной (`1280×800`) и мобильной (`390×844`) вёрстки без единой консольной ошибки.

---

## Представленные проекты

| № | Проект | Стек | Ссылки |
| :--- | :--- | :--- | :--- |
| `01` | **[TicketFlow](https://github.com/VedaGithb/TicketFlow)** | Node.js 24, Fastify 5, TypeScript, PostgreSQL 16, Drizzle, Redis 7, BullMQ, WebSockets, k6 | [GitHub](https://github.com/VedaGithb/TicketFlow) · [Кейс на сайте](https://vedagithb.github.io/portfolio/work/ticketflow) |
| `02` | **[VedaLearn (LMS)](https://github.com/VedaGithb/LMS)** | React 19, TypeScript, TanStack Query v5, Tailwind v4, Express 5, PostgreSQL, Nginx, Docker | [Live Demo](https://lms-client-k1nz.onrender.com) · [GitHub](https://github.com/VedaGithb/LMS) |
| `03` | **[FOCUS.](https://github.com/VedaGithb/Anti-procrastination_app)** | React 19, React Router 7, Express 5, MongoDB, Mongoose 9, JWT, CSS Modules | [GitHub](https://github.com/VedaGithb/Anti-procrastination_app) · [Кейс на сайте](https://vedagithb.github.io/portfolio/work/focus) |

---

## Локальный запуск и деплой

```bash
npm install
npm run dev
```

Проверка типов и сборка:

```bash
npm run typecheck
npm run build
```

Деплой на GitHub Pages выполняется автоматически через [deploy.yml](.github/workflows/deploy.yml) при каждом `push` в ветку `main`.
