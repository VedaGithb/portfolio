import type { Locale, PortfolioContent } from '../types/portfolio';

export const PORTFOLIO_DATA: Record<Locale, PortfolioContent> = {
  ru: {
    meta: {
      siteTitle: 'Влад — Frontend & Fullstack Developer',
      authorName: 'Влад',
      role: 'Frontend & Fullstack Developer',
      locationLabel: 'MSK · UTC+3',
      githubUrl: 'https://github.com/VedaGithb',
      githubHandle: '@VedaGithb',
      githubDisplay: 'github.com/VedaGithb',
      telegramUrl: 'https://t.me/Zitkoy',
      telegramHandle: '@Zitkoy',
      telegramDisplay: 't.me/Zitkoy',
      email: 'vladadyukov890@gmail.com',
      portfolioRepoUrl: 'https://github.com/VedaGithb/portfolio',
      lmsLiveUrl: 'https://lms-client-k1nz.onrender.com',
    },
    a11y: {
      skipToContent: 'Перейти к основному контенту',
      primaryNav: 'Основная навигация',
      projectShortcuts: 'Быстрый переход к кейсам',
      langSwitch: 'Выбор языка',
    },
    nav: {
      work: 'Проекты 03',
      aiNav: 'ИИ-подход',
      stack: 'Стек',
      contact: 'Контакт',
    },
    hero: {
      indexLabel: 'ПОРТФОЛИО 2026',
      kicker: 'ИНЖЕНЕРНОЕ ПОРТФОЛИО · REACT 19 / TYPESCRIPT / NODE.JS',
      aiBadge: 'Собрано с агентным ИИ',
      headlineLines: [
        'Fullstack-системы',
        'на TypeScript, React',
        'и PostgreSQL.',
      ],
      bioLead:
        'Меня зовут Влад. Проектирую веб-приложения на TypeScript, React 19 и Node.js — от конкурентных транзакций в PostgreSQL и Redis до интерактивных интерфейсов.',
      bioTail:
        'Ниже три основных проекта: к каждому приложен рабочий интерактивный стенд и разбор архитектуры.',
      ctaWork: 'Смотреть проекты',
      ctaContact: 'Связаться',
      ledgerTitle: 'Избранные системы',
      ledgerRight: 'Переход к кейсу',
      openCase: 'Открыть разбор',
    },
    aiWorkflow: {
      bandLeft: 'АГЕНТНЫЙ ИИ · КАК СОЗДАН ЭТОТ САЙТ',
      bandRight: 'КОНТРОЛЬ АРХИТЕКТУРЫ × АГЕНТНАЯ СБОРКА',
      kicker: 'ПРОЦЕСС РАЗРАБОТКИ',
      heading: 'Как этот сайт собран с агентным ИИ.',
      lead:
        'Цифры, схемы и симуляторы взяты напрямую из моих репозиториев: агент разобрал SQL-миграции, контроллеры и отчёты k6, собрал интерактивные модели на React и прогнал вёрстку в Chromium.',
      repoCta: 'Исходный код визитки на GitHub',
      steps: [
        {
          num: '01',
          title: 'Анализ реальных репозиториев',
          detail:
            'Агент изучил исходники TicketFlow, LMS и Anti-procrastination_app: SQL-схемы init.sql, пороги рангов в SessionController.js, журнал решений decisions.md и отчёты нагрузочного теста k6.',
        },
        {
          num: '02',
          title: 'Дизайн без карточных шаблонов',
          detail:
            'Вёрстка построена на швейцарской модульной сетке с линиями 1px, строгой типографикой Onest + JetBrains Mono и нулевым border-radius у секций.',
        },
        {
          num: '03',
          title: 'Интерактивные микро-стенды',
          detail:
            'Для каждого проекта вместо статичных скриншотов написаны рабочие React-модели: симулятор конкурентного выкупа мест, плеер уроков и Pomodoro-счётчик с пересчётом рангов.',
        },
        {
          num: '04',
          title: 'Строгие типы и авто-верификация',
          detail:
            'Код проверен через TypeScript strict + noUncheckedIndexedAccess, собран в Vite и протестирован в Chromium на десктопном (1280×720 / 1440×900) и мобильном (390×844) экранах.',
        },
      ],
    },
    sections: {
      workTitle: '01—03 · ОСНОВНЫЕ ПРОЕКТЫ',
      workCount: 'ИНТЕРАКТИВНЫЕ СТЕНДЫ + ИСХОДНЫЙ КОД',
      craftTitle: 'ТЕХНИЧЕСКИЙ ПРОФИЛЬ',
      craftSubtitle: 'ИНСТРУМЕНТЫ В ПРОДАКШЕНЕ И ТЕСТАХ',
    },
    actions: {
      openCase: 'Разбор архитектуры',
      openCaseShort: 'Разбор',
      openDemo: 'Live Demo',
      openGithub: 'GitHub',
      liveBadge: 'ПРОДАКШЕН-ДЕМО',
      backToIndex: 'На главную',
      nextProject: 'Следующий проект',
      copyCmd: 'Копировать команду запуска',
      copied: 'Скопировано',
      cmdCopiedStatus: 'Команда запуска скопирована в буфер обмена',
      copyEmail: 'Копировать',
      emailCopiedStatus: 'Электронная почта скопирована в буфер обмена',
      sendEmail: 'Написать',
    },
    caseLabels: {
      casePrefix: 'КЕЙС',
      specLabel: 'СПЕЦИФИКАЦИЯ',
      problemHeading: 'Контекст и задача',
      problemSub: 'Почему система устроена именно так',
      pipelineHeading: 'Поток данных',
      pipelineSub: 'От запроса клиента до фиксации состояния',
      decisionsHeading: 'Ключевые решения',
      decisionsSub: 'Что защищает систему от сбоев и гонок',
      workbenchLabel: 'Интерактивная модель системы',
    },
    contact: {
      kicker: 'КОНТАКТЫ И КОД',
      title: 'Ищу команду в продукт — Frontend / Fullstack (TypeScript, React, Node.js).',
      telegramLabel: 'Telegram',
      githubLabel: 'GitHub',
      emailLabel: 'Электронная почта',
      colophonNote: 'Влад · @VedaGithb · Собрано с агентным ИИ (React 19 + TypeScript + Motion)',
    },
    projects: [
      {
        index: '01',
        slug: 'ticketflow',
        title: 'TicketFlow',
        shortSubtitle: 'Движок бронирования билетов под пиковой нагрузкой',
        category: 'Backend · Concurrency · Distributed Locking',
        year: '2026',
        githubUrl: 'https://github.com/VedaGithb/TicketFlow',
        summary:
          'Высоконагруженный сервис бронирования мест на мероприятия для Flash Sale сценариев. Гарантирует нулевой овербукинг и отсутствие дедлоков PostgreSQL при сотнях встречных одновременных запросов.',
        problem:
          'При старте продаж сотни пользователей одновременно пытаются выкупить одни и те же места. Наивная проверка «свободно ли место» в коде приводит к double-booking, а хаотичная блокировка пар мест [A, B] и [B, A] порождает взаимные блокировки (40P01) в СУБД.',
        metrics: [
          { value: '323.5 req/s', label: 'Пропускная способность k6' },
          { value: '291.85 ms', label: 'Задержка p95 (avg 223.7 ms)' },
          { value: '0', label: 'Овербукинг при встречной нагрузке' },
          { value: '0', label: 'Дедлоки PostgreSQL (40P01)' },
        ],
        stack: [
          'Node.js 24',
          'TypeScript strict',
          'Fastify 5',
          'PostgreSQL 16',
          'Drizzle ORM',
          'Redis 7',
          'BullMQ',
          'WebSockets',
          'Prometheus + Grafana',
          'k6',
        ],
        quickstartCmd: 'git clone https://github.com/VedaGithb/TicketFlow.git && docker compose up -d',
        pipeline: [
          {
            num: '01',
            title: 'Идемпотентный вход (Redis NX)',
            detail:
              'POST /bookings требует заголовок Idempotency-Key. В Redis атомарно ставится ключ SET ... PROCESSING EX 120 NX — повторный клик не создаёт дубль заказа.',
          },
          {
            num: '02',
            title: 'Детерминированная блокировка строк',
            detail:
              'Массив ID мест сортируется ([...seatIds].sort()), затем выполняется SELECT ... FROM seats WHERE id IN (...) ORDER BY id FOR UPDATE внутри ACID-транзакции.',
          },
          {
            num: '03',
            title: 'Outbox + BullMQ истечение',
            detail:
              'Событие BOOKING_CREATED пишется в ту же транзакцию PostgreSQL. Outbox Relay забирает пачки с FOR UPDATE SKIP LOCKED и ставит 15-минутный таймер в BullMQ.',
          },
          {
            num: '04',
            title: 'Атомарная оплата и WebSocket',
            detail:
              'Оплата проверяет PENDING AND expires_at > NOW() одним UPDATE, исключая гонку со сроком годности. Зал обновляется через Redis Pub/Sub и WS-комнаты.',
          },
        ],
        decisions: [
          {
            title: 'Изоляция пост-коммит сбоев Redis и WebSocket',
            detail:
              'Запись результата в кэш Redis и публикация WS-события вынесены в отдельный try/catch после коммита транзакции. Сбой кэша не удаляет ключ идемпотентности и не превращает созданную бронь в ложный 500.',
          },
          {
            title: 'Устойчивость к Poison Pill через PostgreSQL SAVEPOINT',
            detail:
              'Обработка каждого события в пачке Outbox Relay изолирована вложенным SAVEPOINT (tx.transaction). Битое сообщение после 3 попыток уходит в FAILED (Dead Letter), не откатывая валидные заказы.',
          },
          {
            title: 'Защита от IDOR и ленивые WS-подписки',
            detail:
              'userId извлекается только из проверенного JWT, а Redis-подписка на комнату зала активируется при входе первого зрителя и автоматически закрывается, когда комната пустеет.',
          },
        ],
        specHeading: 'API и служебные эндпоинты',
        specColumns: ['Метод', 'Маршрут', 'Назначение'],
        specEntries: [
          { col1: 'POST', col2: '/auth/register · /auth/login', col3: 'Регистрация и аутентификация с JWT (bcryptjs)' },
          { col1: 'POST', col2: '/bookings', col3: 'Создание брони с обязательным Idempotency-Key и строковой блокировкой' },
          { col1: 'POST', col2: '/bookings/:id/pay', col3: 'Условный атомарный переход PENDING → CONFIRMED до expires_at' },
          { col1: 'WS', col2: '/events/:id/live', col3: 'Real-time статусы мест зала через Redis Pub/Sub и 30s heartbeat' },
          { col1: 'GET', col2: '/docs · /metrics · /health', col3: 'Swagger OpenAPI, метрики Prometheus и проверка готовности' },
        ],
      },
      {
        index: '02',
        slug: 'vedalearn',
        title: 'VedaLearn',
        shortSubtitle: 'Образовательная fullstack LMS-платформа для разработчиков',
        category: 'Fullstack · React 19 · PostgreSQL · Docker',
        year: '2026',
        githubUrl: 'https://github.com/VedaGithb/LMS',
        liveUrl: 'https://lms-client-k1nz.onrender.com',
        coldStartNote: 'Сервер на Render Free: первый запрос после простоя может занять ~25–30 сек.',
        summary:
          'Учебная LMS на 9 курсов по веб-разработке: блочный плеер уроков с сохранением позиции скролла, трекинг прогресса в PostgreSQL и запуск одной командой в Docker.',
        problem:
          'Платформа сочетает интерфейс чтения длинных технических уроков с надёжным хранением прогресса студента, фильтрацией каталога и запуском всей инфраструктуры одной командой.',
        metrics: [
          { value: '9 курсов / 27 модулей', label: 'Каталог и программа обучения' },
          { value: 'Память скролла', label: 'Автосохранение позиции чтения' },
          { value: '1 команда Docker', label: 'Nginx + API + автосид init.sql' },
          { value: 'Render Live', label: 'Продакшен-стенд + GitHub CI' },
        ],
        stack: [
          'React 19',
          'TypeScript',
          'Vite',
          'Tailwind CSS v4',
          'TanStack Query v5',
          'Express 5',
          'PostgreSQL',
          'Zod',
          'Nginx Alpine',
          'Docker Compose',
        ],
        quickstartCmd: 'git clone https://github.com/VedaGithb/LMS.git && docker compose up -d --build',
        pipeline: [
          {
            num: '01',
            title: 'Feature-модульная структура SPA',
            detail:
              'Клиент разделён на app/, features/ (auth, courses, lessons), pages/ и shared/ с типизированным axios-клиентом и кешированием в TanStack Query v5.',
          },
          {
            num: '02',
            title: 'Плеер уроков и трекинг скролла',
            detail:
              'Блочный рендер теории и кода запоминает позицию чтения в уроке, обновляет прогресс модуля и поддерживает автопереход к следующему материалу.',
          },
          {
            num: '03',
            title: 'REST API на Express 5 + Zod',
            detail:
              'Маршруты auth, courses, modules, lessons и enrollments валидируются Zod-схемами и работают напрямую с пулом PostgreSQL через параметризованные запросы.',
          },
          {
            num: '04',
            title: 'Multi-stage Docker + init.sql',
            detail:
              'Nginx раздаёт статику React и проксирует /api на backend, а init.sql автоматически разворачивает схему и 9 курсов с уроками при первом старте.',
          },
        ],
        decisions: [
          {
            title: 'TanStack Query v5 для серверного состояния',
            detail:
              'Каталог курсов, записи на обучение (enrollments) и отметки о прохождении уроков синхронизируются с автоматической инвалидацией кеша без ручного дублирования стейта.',
          },
          {
            title: 'Персональные настройки чтения',
            detail:
              'Переключение темы (Dark / Light), размер шрифта плеера и автопереход сохраняются в localStorage и применяются мгновенно без перезагрузки страницы.',
          },
          {
            title: 'Готовый продакшен-контур',
            detail:
              'Проект развёрнут в сети (Render) с поддержкой SSL подключения к облачной PostgreSQL через DATABASE_URL и CI-проверкой сборки в GitHub Actions.',
          },
        ],
        specHeading: 'Модули и разделы платформы',
        specColumns: ['Слой', 'Директория / Роут', 'Ответственность'],
        specEntries: [
          { col1: 'Frontend', col2: 'features/courses · /courses', col3: 'Каталог из 9 курсов, фильтрация по категориям и поиск' },
          { col1: 'Frontend', col2: 'features/lessons · Lesson Player', col3: 'Блочный контент, код-сниппеты, прогресс-бар и скролл-память' },
          { col1: 'Backend', col2: 'routes/{auth,courses,lessons,enrollments}', col3: 'JWT-защита, Zod-валидация и SQL-сервисы на pg pool' },
          { col1: 'Infra', col2: 'nginx.conf · init.sql · docker-compose.yml', col3: 'SPA rewrite, проксирование /api и авто-инициализация БД' },
        ],
      },
      {
        index: '03',
        slug: 'focus',
        title: 'FOCUS.',
        shortSubtitle: 'Рабочее пространство глубокого фокуса, Pomodoro и рейтинг',
        category: 'MERN · React 19 · MongoDB Aggregation',
        year: '2026',
        githubUrl: 'https://github.com/VedaGithb/Anti-procrastination_app',
        summary:
          'Приложение для борьбы с прокрастинацией: Pomodoro-таймер с привязкой к конкретным задачам, защита от потери сессии при перезагрузке, дневная аналитика и рейтинг пользователей по чистому времени работы.',
        problem:
          'Обычные таймеры часто плодят мусорные записи при случайном запуске и считают перерывы наравне с работой. FOCUS разделяет рабочий цикл и отдых на уровне модели данных и серверной агрегации.',
        metrics: [
          { value: '25 / 5 мин', label: 'Режимы Focus (#FF6B4A) и Break (#4AFFB4)' },
          { value: '0 мусора', label: 'Запись в MongoDB только после финиша' },
          { value: '3 ранга', label: 'Новичок → Фокусник → Мастер фокуса' },
          { value: '6 сессий', label: 'Дневная цель и учёт часов на задаче' },
        ],
        stack: [
          'React 19',
          'React Router 7',
          'Vite',
          'Axios',
          'CSS Modules',
          'Node.js',
          'Express 5',
          'MongoDB',
          'Mongoose 9',
          'JWT + bcrypt',
        ],
        quickstartCmd: 'git clone https://github.com/VedaGithb/Anti-procrastination_app.git',
        pipeline: [
          {
            num: '01',
            title: 'Таймер с локальным восстановлением',
            detail:
              'SVG-кольцо прогресса и оставшееся время (timer_seconds, timer_mode) сохраняются в localStorage — обновление вкладки не сбрасывает текущий фокус-блок.',
          },
          {
            num: '02',
            title: 'Чистая фиксация в MongoDB',
            detail:
              'POST /sessions/start не засоряет базу черновиками. Лишь завершённый блок вызывает /sessions/stop и атомарно увеличивает $inc: { totalSecondsSpent } у задачи.',
          },
          {
            num: '03',
            title: 'Aggregation Pipeline лидерборда',
            detail:
              'MongoDB агрегация фильтрует $match: { type: "work" }, суммирует durationSeconds по пользователю, подтягивает $lookup из users и вычисляет ранг.',
          },
          {
            num: '04',
            title: 'Dashboard и задачи',
            detail:
              'Дашборд собирает /sessions/stats за текущие сутки, недельный график активности и топ-3 участников рейтинга.',
          },
        ],
        decisions: [
          {
            title: 'Атомарный учёт времени на задаче',
            detail:
              'Привязка таймера к маршруту /timer/:taskId сразу суммирует отработанные секунды в документ задачи через Mongoose $inc без риска перезаписи.',
          },
          {
            title: 'Исключение перерывов из рейтинга',
            detail:
              'В getLeaderboard на уровне БД отсекаются сессии отдыха — в таблицу попадает только реальное сфокусированное время с разделением рангов (60 и 300 минут).',
          },
          {
            title: 'Чёткое разделение маршрутов',
            detail:
              'Защищённый AppLayout с навигацией по Dashboard, Timer, Tasks, Leaderboard и Profile, защищённый JWT-мидлваром на бэкенде Express 5.',
          },
        ],
        specHeading: 'Маршруты клиента и API',
        specColumns: ['Слой', 'Эндпоинт / Экран', 'Функциональность'],
        specEntries: [
          { col1: 'Client', col2: '/timer/:taskId?', col3: 'SVG-кольцо Pomodoro, смена Focus/Break и привязка к задаче' },
          { col1: 'Client', col2: '/dashboard · /tasks', col3: 'Дневная сводка, 7-дневный график, управление списком задач' },
          { col1: 'API', col2: 'POST /sessions/stop', col3: 'Сохранение завершённой сессии и инкремент времени в Task' },
          { col1: 'API', col2: 'GET /sessions/leaderboard · /stats', col3: 'MongoDB $match/$group/$lookup рейтинг и статистика дня' },
        ],
      },
    ],
    craftRows: [
      {
        index: '01',
        layer: 'Frontend и интерфейсы',
        items: 'TypeScript (strict), React 19, Vite, React Router 7, TanStack Query v5, Tailwind CSS v4, CSS Modules, Motion',
        refs: [
          { index: '02', slug: 'vedalearn', label: '02 VedaLearn' },
          { index: '03', slug: 'focus', label: '03 FOCUS.' },
        ],
      },
      {
        index: '02',
        layer: 'Backend и конкурентность',
        items: 'Node.js 22/24, Fastify 5, Express 5, JWT + bcrypt, Zod, WebSockets, Row Locking (FOR UPDATE), Outbox + BullMQ',
        refs: [
          { index: '01', slug: 'ticketflow', label: '01 TicketFlow' },
          { index: '02', slug: 'vedalearn', label: '02 VedaLearn' },
          { index: '03', slug: 'focus', label: '03 FOCUS.' },
        ],
      },
      {
        index: '03',
        layer: 'Данные, инфраструктура и тесты',
        items: 'PostgreSQL 16 (Drizzle ORM, pg), Redis 7, MongoDB (Mongoose), Docker Compose, Nginx, Prometheus, Grafana, k6',
        refs: [
          { index: '01', slug: 'ticketflow', label: '01 TicketFlow' },
          { index: '02', slug: 'vedalearn', label: '02 VedaLearn' },
          { index: '03', slug: 'focus', label: '03 FOCUS.' },
        ],
      },
    ],
  },
  en: {
    meta: {
      siteTitle: 'Vlad — Frontend & Fullstack Developer',
      authorName: 'Vlad',
      role: 'Frontend & Fullstack Developer',
      locationLabel: 'MSK · UTC+3',
      githubUrl: 'https://github.com/VedaGithb',
      githubHandle: '@VedaGithb',
      githubDisplay: 'github.com/VedaGithb',
      telegramUrl: 'https://t.me/Zitkoy',
      telegramHandle: '@Zitkoy',
      telegramDisplay: 't.me/Zitkoy',
      email: 'vladadyukov890@gmail.com',
      portfolioRepoUrl: 'https://github.com/VedaGithb/portfolio',
      lmsLiveUrl: 'https://lms-client-k1nz.onrender.com',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      primaryNav: 'Primary navigation',
      projectShortcuts: 'Project shortcuts',
      langSwitch: 'Language switch',
    },
    nav: {
      work: 'Work 03',
      aiNav: 'AI Workflow',
      stack: 'Stack',
      contact: 'Contact',
    },
    hero: {
      indexLabel: 'INDEX 2026',
      kicker: 'ENGINEERING PORTFOLIO · REACT 19 / TYPESCRIPT / NODE.JS',
      aiBadge: 'Built with Agentic AI',
      headlineLines: [
        'Fullstack web systems',
        'from SQL transactions',
        'to React UI.',
      ],
      bioLead:
        'I am Vlad. I build web applications with TypeScript, React 19, and Node.js — from concurrent PostgreSQL and Redis engines to responsive UIs.',
      bioTail:
        'Below are three core projects, each paired with an interactive workbench and architecture breakdown.',
      ctaWork: 'Explore work',
      ctaContact: 'Get in touch',
      ledgerTitle: 'Selected Systems',
      ledgerRight: 'Open case study',
      openCase: 'Read case',
    },
    aiWorkflow: {
      bandLeft: 'AI-ASSISTED ENGINEERING · HOW THIS SITE WAS BUILT',
      bandRight: 'ARCHITECTURAL DIRECTION × AGENTIC EXECUTION',
      kicker: 'BUILD WORKFLOW',
      heading: 'How this site was built with agentic AI.',
      lead:
        'Every metric, schema, and simulator comes straight from my repositories: the agent read SQL dumps, controllers, and k6 benchmarks, built interactive React models, and verified the layout in Chromium.',
      repoCta: 'Portfolio source on GitHub',
      steps: [
        {
          num: '01',
          title: 'Real Repository Inspection',
          detail:
            'The agent audited TicketFlow, LMS, and Anti-procrastination_app sources directly: init.sql course seeds, SessionController.js rank thresholds, decisions.md notes, and k6 stress-test logs.',
        },
        {
          num: '02',
          title: 'Zero-Card Editorial Layout',
          detail:
            'Built on a Swiss-editorial grid with 1px hairlines, Onest + JetBrains Mono typography, and zero rounded section cards or neon gradients.',
        },
        {
          num: '03',
          title: 'Live Interactive Workbenches',
          detail:
            'Instead of static screenshots, each project ships with a functional React model: concurrent Flash Sale seat locking, scrollable LMS lesson player, and Pomodoro rank calculator.',
        },
        {
          num: '04',
          title: 'Strict Types & Browser QA',
          detail:
            'Verified via TypeScript strict + noUncheckedIndexedAccess, Vite production builds, and automated Chromium inspection across desktop (1280×720 / 1440×900) and mobile (390×844) viewports.',
        },
      ],
    },
    sections: {
      workTitle: '01—03 · SELECTED SYSTEMS',
      workCount: 'INTERACTIVE WORKBENCHES + SOURCE',
      craftTitle: 'TECHNICAL SPECIFICATION',
      craftSubtitle: 'PRODUCTION & TESTED STACK',
    },
    actions: {
      openCase: 'Architecture breakdown',
      openCaseShort: 'Case study',
      openDemo: 'Live Demo',
      openGithub: 'GitHub',
      liveBadge: 'LIVE PRODUCTION',
      backToIndex: 'Back to index',
      nextProject: 'Next project',
      copyCmd: 'Copy quickstart command',
      copied: 'Copied',
      cmdCopiedStatus: 'Quickstart command copied to clipboard',
      copyEmail: 'Copy',
      emailCopiedStatus: 'Email address copied to clipboard',
      sendEmail: 'Email',
    },
    caseLabels: {
      casePrefix: 'CASE',
      specLabel: 'SPECIFICATION',
      problemHeading: 'Context & problem',
      problemSub: 'Why the system is designed this way',
      pipelineHeading: 'Execution pipeline',
      pipelineSub: 'From client request to committed state',
      decisionsHeading: 'Key engineering decisions',
      decisionsSub: 'Safeguards against races and silent failures',
      workbenchLabel: 'Interactive system workbench',
    },
    contact: {
      kicker: 'CONTACT & SOURCE',
      title: 'Looking for a product team — Frontend / Fullstack (TypeScript, React, Node.js).',
      telegramLabel: 'Telegram',
      githubLabel: 'GitHub',
      emailLabel: 'Email',
      colophonNote: 'Vlad · @VedaGithb · Built with Agentic AI (React 19 + TypeScript + Motion)',
    },
    projects: [
      {
        index: '01',
        slug: 'ticketflow',
        title: 'TicketFlow',
        shortSubtitle: 'High-concurrency flash sale ticket booking engine',
        category: 'Backend · Concurrency · Distributed Locking',
        year: '2026',
        githubUrl: 'https://github.com/VedaGithb/TicketFlow',
        summary:
          'High-concurrency event seat booking backend built for flash-sale traffic. Guarantees zero overbooking and zero PostgreSQL deadlocks under simultaneous counter-ordered requests.',
        problem:
          'During flash sales, hundreds of clients race for the same seats. Application-level checks leak double bookings, while locking seat pairs in opposite orders ([A, B] vs [B, A]) triggers PostgreSQL 40P01 deadlocks.',
        metrics: [
          { value: '323.5 req/s', label: 'k6 single-node throughput' },
          { value: '291.85 ms', label: 'p95 latency (avg 223.7 ms)' },
          { value: '0', label: 'Overbookings under contention' },
          { value: '0', label: 'PostgreSQL deadlocks (40P01)' },
        ],
        stack: [
          'Node.js 24',
          'TypeScript strict',
          'Fastify 5',
          'PostgreSQL 16',
          'Drizzle ORM',
          'Redis 7',
          'BullMQ',
          'WebSockets',
          'Prometheus + Grafana',
          'k6',
        ],
        quickstartCmd: 'git clone https://github.com/VedaGithb/TicketFlow.git && docker compose up -d',
        pipeline: [
          {
            num: '01',
            title: 'Idempotent Entry (Redis NX)',
            detail:
              'POST /bookings requires Idempotency-Key. Redis atomically acquires SET ... PROCESSING EX 120 NX so retries or double clicks never duplicate orders.',
          },
          {
            num: '02',
            title: 'Deterministic Row Locking',
            detail:
              'Requested seat IDs are sorted ([...seatIds].sort()) and locked via SELECT ... FROM seats WHERE id IN (...) ORDER BY id FOR UPDATE inside an ACID transaction.',
          },
          {
            num: '03',
            title: 'Transactional Outbox + BullMQ',
            detail:
              'BOOKING_CREATED is persisted in the same transaction. Outbox Relay polls with FOR UPDATE SKIP LOCKED and schedules a 15-minute BullMQ expiration job.',
          },
          {
            num: '04',
            title: 'Expiration-Safe Payment & WS',
            detail:
              'Payment runs a conditional UPDATE checking PENDING AND expires_at > NOW(), then broadcasts live hall updates over lazy Redis Pub/Sub WebSocket rooms.',
          },
        ],
        decisions: [
          {
            title: 'Post-commit Redis & WebSocket error isolation',
            detail:
              'Writing the cached response to Redis and publishing WebSocket updates happen in an isolated try/catch after PostgreSQL commits—never rolling back or turning a real booking into a 500.',
          },
          {
            title: 'Poison-pill isolation via PostgreSQL SAVEPOINT',
            detail:
              'Each Outbox event in a 20-item batch executes inside a nested SAVEPOINT (tx.transaction). After 3 failures an event moves to FAILED without stalling healthy orders.',
          },
          {
            title: 'BOLA protection & lazy WS rooms',
            detail:
              'userId is derived strictly from the verified JWT, and Redis Pub/Sub subscriptions attach only when the first client enters an event room and clean up when empty.',
          },
        ],
        specHeading: 'API & operational endpoints',
        specColumns: ['Method', 'Route', 'Responsibility'],
        specEntries: [
          { col1: 'POST', col2: '/auth/register · /auth/login', col3: 'JWT registration & login with bcryptjs password hashing' },
          { col1: 'POST', col2: '/bookings', col3: 'Idempotent seat lock & ACID booking + outbox event creation' },
          { col1: 'POST', col2: '/bookings/:id/pay', col3: 'Atomic PENDING → CONFIRMED transition guarded by expires_at > NOW()' },
          { col1: 'WS', col2: '/events/:id/live', col3: 'Real-time hall seat updates with lazy Redis Pub/Sub & 30s heartbeat' },
          { col1: 'GET', col2: '/docs · /metrics · /health', col3: 'Swagger OpenAPI UI, Prometheus metrics, and healthcheck' },
        ],
      },
      {
        index: '02',
        slug: 'vedalearn',
        title: 'VedaLearn',
        shortSubtitle: 'Fullstack developer LMS platform with interactive lesson player',
        category: 'Fullstack · React 19 · PostgreSQL · Docker',
        year: '2026',
        githubUrl: 'https://github.com/VedaGithb/LMS',
        liveUrl: 'https://lms-client-k1nz.onrender.com',
        coldStartNote: 'Hosted on Render Free tier: cold start after idle may take ~25–30s.',
        summary:
          'Fullstack developer learning management platform featuring a structured course catalog, block-based lesson player with scroll-position persistence, student dashboard, and Nginx + Docker deployment.',
        problem:
          'Technical learning requires distraction-free reading with code snippets, reliable lesson progress persistence across devices, and reproducible one-command container orchestration.',
        metrics: [
          { value: '9 courses / 27 modules', label: 'Catalog & learning curriculum' },
          { value: 'Scroll memory', label: 'Auto-saves reading position' },
          { value: '1-cmd Docker', label: 'Nginx + API + auto-seeded DB' },
          { value: 'Render Live', label: 'Production deploy + GitHub CI' },
        ],
        stack: [
          'React 19',
          'TypeScript',
          'Vite',
          'Tailwind CSS v4',
          'TanStack Query v5',
          'Express 5',
          'PostgreSQL',
          'Zod',
          'Nginx Alpine',
          'Docker Compose',
        ],
        quickstartCmd: 'git clone https://github.com/VedaGithb/LMS.git && docker compose up -d --build',
        pipeline: [
          {
            num: '01',
            title: 'Feature-Sliced React Architecture',
            detail:
              'Frontend is organized by domain (features/auth, features/courses, features/lessons) with typed Axios requests cached via TanStack Query v5.',
          },
          {
            num: '02',
            title: 'Interactive Lesson Player',
            detail:
              'Renders theory blocks and code snippets, remembers scroll depth while reading, tracks module completion, and supports auto-advance.',
          },
          {
            num: '03',
            title: 'Express 5 + Zod + PostgreSQL',
            detail:
              'REST endpoints for auth, courses, modules, lessons, and enrollments validate payloads with Zod and query PostgreSQL via parameterized pg pool queries.',
          },
          {
            num: '04',
            title: 'Multi-Stage Docker & Auto-Seed',
            detail:
              'Nginx Alpine serves the React bundle with SPA fallback and proxies /api to Express while init.sql seeds all 9 courses on boot.',
          },
        ],
        decisions: [
          {
            title: 'TanStack Query server-state cache',
            detail:
              'Course lists, enrollments, and lesson progress invalidate and refetch cleanly without brittle manual Redux boilerplate.',
          },
          {
            title: 'Persistent reader preferences',
            detail:
              'Dark/Light theme, reader font size, and auto-advance toggle persist in localStorage and adapt the reading workspace immediately.',
          },
          {
            title: 'Cloud-ready database & CI checks',
            detail:
              'Supports cloud DATABASE_URL SSL connections in production on Render alongside GitHub Actions validation for both fullstack build and Docker image.',
          },
        ],
        specHeading: 'System modules & layers',
        specColumns: ['Layer', 'Directory / Route', 'Responsibility'],
        specEntries: [
          { col1: 'Frontend', col2: 'features/courses · /courses', col3: '9-course catalog with category filtering and search' },
          { col1: 'Frontend', col2: 'features/lessons · Lesson Player', col3: 'Block theory + code snippets, scroll memory & module sidebar' },
          { col1: 'Backend', col2: 'routes/{auth,courses,lessons,enrollments}', col3: 'JWT middleware, Zod schemas, and pg pool SQL services' },
          { col1: 'Infra', col2: 'nginx.conf · init.sql · docker-compose.yml', col3: 'SPA rewrite, /api proxy, and automatic PostgreSQL seeding' },
        ],
      },
      {
        index: '03',
        slug: 'focus',
        title: 'FOCUS.',
        shortSubtitle: 'Deep work Pomodoro workspace with task tracking and live rankings',
        category: 'MERN · React 19 · MongoDB Aggregation',
        year: '2026',
        githubUrl: 'https://github.com/VedaGithb/Anti-procrastination_app',
        summary:
          'Anti-procrastination workspace combining a task-linked SVG Pomodoro timer, local state resilience, daily focus analytics, and a MongoDB-aggregated leaderboard.',
        problem:
          'Naive Pomodoro timers pollute the database on accidental clicks and mix break time with real work. FOCUS enforces clean session writes and server-side work-only rank aggregation.',
        metrics: [
          { value: '25 / 5 min', label: 'Focus (#FF6B4A) & Break (#4AFFB4) modes' },
          { value: '0 junk rows', label: 'DB write only upon completed session' },
          { value: '3 ranks', label: 'Beginner → Focused → Focus Master' },
          { value: '6 sessions', label: 'Daily goal bar & task time tracking' },
        ],
        stack: [
          'React 19',
          'React Router 7',
          'Vite',
          'Axios',
          'CSS Modules',
          'Node.js',
          'Express 5',
          'MongoDB',
          'Mongoose 9',
          'JWT + bcrypt',
        ],
        quickstartCmd: 'git clone https://github.com/VedaGithb/Anti-procrastination_app.git',
        pipeline: [
          {
            num: '01',
            title: 'Resilient SVG Timer Engine',
            detail:
              'SVG circular progress and active mode/seconds persist to localStorage (timer_seconds, timer_mode) so refreshing never interrupts a session.',
          },
          {
            num: '02',
            title: 'Write-Clean Session Stop',
            detail:
              'Starting a timer creates zero DB clutter. Only completed work blocks hit POST /sessions/stop and atomically $inc totalSecondsSpent on the linked Task.',
          },
          {
            num: '03',
            title: 'MongoDB Leaderboard Pipeline',
            detail:
              '$match filters type: "work", $group sums durationSeconds per user, $lookup joins user profiles, and ranks resolve automatically.',
          },
          {
            num: '04',
            title: 'Deep Work Dashboard',
            detail:
              'Aggregates /sessions/stats for daily focus minutes, session goal progress, streaks, and a 7-day activity histogram.',
          },
        ],
        decisions: [
          {
            title: 'Atomic task time attribution',
            detail:
              'Launching /timer/:taskId binds the Pomodoro clock to a specific task and increments its Mongoose totalSecondsSpent atomically.',
          },
          {
            title: 'Work-only competitive ranking',
            detail:
              'Breaks are excluded inside the MongoDB aggregation query itself, keeping rankings fair across the 60m and 300m mastery thresholds.',
          },
          {
            title: 'Protected multi-view workspace',
            detail:
              'Sidebar AppLayout coordinates Dashboard, Timer, Tasks, Leaderboard, and Profile behind Express JWT authentication.',
          },
        ],
        specHeading: 'Client views & API endpoints',
        specColumns: ['Layer', 'Route / Endpoint', 'Behavior'],
        specEntries: [
          { col1: 'Client', col2: '/timer/:taskId?', col3: 'SVG ring countdown, Focus/Break toggle, and bound task context' },
          { col1: 'Client', col2: '/dashboard · /tasks', col3: 'Daily focus telemetry, 7-day chart, and task management' },
          { col1: 'API', col2: 'POST /sessions/stop', col3: 'Persists finished session and $inc increments Task duration' },
          { col1: 'API', col2: 'GET /sessions/leaderboard · /stats', col3: 'MongoDB $match/$group/$lookup leaderboard & daily summary' },
        ],
      },
    ],
    craftRows: [
      {
        index: '01',
        layer: 'Frontend & Interfaces',
        items: 'TypeScript (strict), React 19, Vite, React Router 7, TanStack Query v5, Tailwind CSS v4, CSS Modules, Motion',
        refs: [
          { index: '02', slug: 'vedalearn', label: '02 VedaLearn' },
          { index: '03', slug: 'focus', label: '03 FOCUS.' },
        ],
      },
      {
        index: '02',
        layer: 'Backend & Concurrency',
        items: 'Node.js 22/24, Fastify 5, Express 5, JWT + bcrypt, Zod, WebSockets, Row Locking (FOR UPDATE), Outbox + BullMQ',
        refs: [
          { index: '01', slug: 'ticketflow', label: '01 TicketFlow' },
          { index: '02', slug: 'vedalearn', label: '02 VedaLearn' },
          { index: '03', slug: 'focus', label: '03 FOCUS.' },
        ],
      },
      {
        index: '03',
        layer: 'Data, Infra & Verification',
        items: 'PostgreSQL 16 (Drizzle ORM, pg), Redis 7, MongoDB (Mongoose), Docker Compose, Nginx, Prometheus, Grafana, k6',
        refs: [
          { index: '01', slug: 'ticketflow', label: '01 TicketFlow' },
          { index: '02', slug: 'vedalearn', label: '02 VedaLearn' },
          { index: '03', slug: 'focus', label: '03 FOCUS.' },
        ],
      },
    ],
  },
};

