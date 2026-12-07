import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface CourseSample {
  id: number;
  titleRu: string;
  titleEn: string;
  category: 'Frontend' | 'Backend' | 'SQL & Arch';
  modulesTotal: number;
  defaultCompleted: number;
  lessonTitleRu: string;
  lessonTitleEn: string;
  excerptRu: string;
  excerptEn: string;
  codeSnippet: string;
}

const COURSES: readonly CourseSample[] = [
  {
    id: 1,
    titleRu: 'React',
    titleEn: 'React',
    category: 'Frontend',
    modulesTotal: 3,
    defaultCompleted: 2,
    lessonTitleRu: 'Архитектура React-приложений и TanStack Query',
    lessonTitleEn: 'React App Architecture & TanStack Query',
    excerptRu:
      'Разделение клиентского UI-стейта и серверного кэша исключает дублирующие эффекты и упрощает инвалидацию после мутаций.',
    excerptEn:
      'Separating client UI state from server cache removes redundant effects and keeps post-mutation invalidation predictable.',
    codeSnippet: `const { data: courses } = useQuery({\n  queryKey: ['courses', category],\n  queryFn: () => api.getCourses(category),\n});`,
  },
  {
    id: 2,
    titleRu: 'TypeScript',
    titleEn: 'TypeScript',
    category: 'Frontend',
    modulesTotal: 3,
    defaultCompleted: 2,
    lessonTitleRu: 'Generics, Utility Types и контракты API',
    lessonTitleEn: 'Generics, Utility Types & API Contracts',
    excerptRu:
      'Строгие типы связывают Zod-схемы бэкенда с клиентскими запросами — ошибки структуры ловятся до сборки.',
    excerptEn:
      'Strict TypeScript types bind backend Zod schemas directly to frontend fetchers so shape drift fails at compile time.',
    codeSnippet: `type LessonProgress<T extends { id: number }> = {\n  item: T;\n  scrollPercent: number;\n  completed: boolean;\n};`,
  },
  {
    id: 4,
    titleRu: 'PostgreSQL + SQL',
    titleEn: 'PostgreSQL + SQL',
    category: 'SQL & Arch',
    modulesTotal: 3,
    defaultCompleted: 2,
    lessonTitleRu: 'JOIN, индексы и нормализация схемы LMS',
    lessonTitleEn: 'JOINs, Indexes & LMS Schema Normalization',
    excerptRu:
      'Связи courses -> modules -> lessons и таблица enrollments позволяют получать дерево курса и прогресс одним параметризованным запросом.',
    excerptEn:
      'Relational links from courses -> modules -> lessons and enrollments retrieve course trees and progress in a single parameterized query.',
    codeSnippet: `SELECT m.id, m.title, COUNT(l.id) AS lessons_count\nFROM modules m\nJOIN lessons l ON l.module_id = m.id\nWHERE m.course_id = $1 GROUP BY m.id;`,
  },
  {
    id: 7,
    titleRu: 'Python & FastAPI',
    titleEn: 'Python & FastAPI',
    category: 'Backend',
    modulesTotal: 3,
    defaultCompleted: 1,
    lessonTitleRu: 'Pydantic v2, DI и асинхронный PostgreSQL',
    lessonTitleEn: 'Pydantic v2, DI & Async PostgreSQL',
    excerptRu:
      'Внедрение зависимостей (Depends) и строгая валидация схем формируют чистые асинхронные сервисы с OpenAPI-документацией.',
    excerptEn:
      'Dependency injection and strict Pydantic v2 validation yield clean async services with automatic OpenAPI specs.',
    codeSnippet: `@router.get("/courses/{course_id}")\nasync def get_course(course_id: int, db: AsyncSession = Depends(get_db)):\n    return await repo.fetch_with_modules(db, course_id)`,
  },
  {
    id: 9,
    titleRu: 'Архитектура ПО и SOLID',
    titleEn: 'Software Architecture & SOLID',
    category: 'SQL & Arch',
    modulesTotal: 3,
    defaultCompleted: 1,
    lessonTitleRu: 'Clean Architecture и паттерн Strategy',
    lessonTitleEn: 'Clean Architecture & Strategy Pattern',
    excerptRu:
      'Изоляция бизнес-логики от Express-роутов и SQL-драйвера упрощает тестирование и перенос в облачные окружения.',
    excerptEn:
      'Decoupling domain services from Express routes and pg pool keeps business logic testable and portable across environments.',
    codeSnippet: `interface AuthStrategy {\n  verify(token: string): Promise<UserClaims>;\n}`,
  },
];

interface VedaLearnStageProps {
  variant?: 'compact' | 'expanded';
}

export function VedaLearnStage({ variant = 'compact' }: VedaLearnStageProps) {
  const { locale, content } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'ALL' | CourseSample['category']>('ALL');
  const [selectedId, setSelectedId] = useState<number>(1);
  const [fontSize, setFontSize] = useState<13 | 14 | 15>(14);
  const [completedMap, setCompletedMap] = useState<Record<number, boolean>>({
    2: true,
  });

  const categories = useMemo(
    () =>
      [
        { key: 'ALL', label: locale === 'ru' ? 'Избранные (5 из 9)' : 'Featured (5 of 9)' },
        { key: 'Frontend', label: 'Frontend' },
        { key: 'Backend', label: 'Backend' },
        { key: 'SQL & Arch', label: 'SQL & Arch' },
      ] as const,
    [locale],
  );

  const visibleCourses = useMemo(() => {
    if (activeCategory === 'ALL') return COURSES;
    return COURSES.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const activeCourse =
    visibleCourses.find((c) => c.id === selectedId) ?? visibleCourses[0] ?? COURSES[0]!;

  const isLessonDone = Boolean(completedMap[activeCourse.id]);
  const completedCount = isLessonDone
    ? activeCourse.modulesTotal
    : activeCourse.defaultCompleted;
  const progressPct = Math.round((completedCount / activeCourse.modulesTotal) * 100);

  const toggleComplete = () => {
    setCompletedMap((prev) => ({
      ...prev,
      [activeCourse.id]: !prev[activeCourse.id],
    }));
  };

  return (
    <section
      className="workbench"
      aria-label={locale === 'ru' ? 'Интерактивный стенд VedaLearn' : 'VedaLearn interactive course workbench'}
    >
      <div className="workbench-bar">
        <span className="workbench-bar-title">
          <span className="status-dot" style={{ background: 'var(--signal-blue)' }} />
          VEDALEARN LMS · INIT.SQL CATALOG
        </span>
        <span>NGINX / EXPRESS 5</span>
      </div>

      <div
        className="vl-tabs"
        role="group"
        aria-label={locale === 'ru' ? 'Фильтр курсов по категориям' : 'Filter courses by category'}
      >
        {categories.map((cat) => {
          const active = activeCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              aria-pressed={active}
              className={`vl-tab ${active ? 'is-active' : ''}`}
              onClick={() => {
                setActiveCategory(cat.key);
                const firstInCat =
                  cat.key === 'ALL'
                    ? COURSES[0]
                    : COURSES.find((c) => c.category === cat.key);
                if (firstInCat) setSelectedId(firstInCat.id);
              }}
            >
              {cat.label}
              {active && (
                <motion.span
                  layoutId={`vl-underline-${variant}`}
                  className="vl-tab-underline"
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="vl-split">
        <div
          className="vl-course-list"
          role="group"
          aria-label={locale === 'ru' ? 'Список курсов' : 'Course list'}
        >
          {visibleCourses.map((course) => {
            const active = course.id === activeCourse.id;
            return (
              <button
                key={course.id}
                type="button"
                aria-pressed={active}
                className={`vl-course-btn ${active ? 'is-active' : ''}`}
                onClick={() => setSelectedId(course.id)}
              >
                <div>
                  <div className="vl-course-name">
                    {locale === 'ru' ? course.titleRu : course.titleEn}
                  </div>
                  <div className="vl-course-meta">
                    {course.category} · {course.modulesTotal}{' '}
                    {locale === 'ru' ? 'модуля' : 'modules'}
                  </div>
                </div>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--fg-dim)' }}>
                  0{course.id}
                </span>
              </button>
            );
          })}
        </div>

        <div className="vl-reader">
          <div>
            <div className="vl-reader-head">
              <div>
                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--signal-blue)' }}>
                  {locale === 'ru'
                    ? `ПЛЕЕР УРОКА · ШРИФТ ${fontSize}px`
                    : `LESSON PLAYER · ${fontSize}px`}
                </div>
                <div style={{ fontSize: '0.96rem', fontWeight: 500, marginTop: '0.2rem' }}>
                  {locale === 'ru' ? activeCourse.lessonTitleRu : activeCourse.lessonTitleEn}
                </div>
              </div>

              <div
                className="vl-font-controls"
                role="group"
                aria-label={locale === 'ru' ? 'Размер шрифта урока' : 'Lesson font size'}
              >
                {([13, 14, 15] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    aria-pressed={fontSize === sz}
                    className={`vl-font-btn ${fontSize === sz ? 'is-active' : ''}`}
                    onClick={() => setFontSize(sz)}
                  >
                    {sz}px
                  </button>
                ))}
              </div>
            </div>

            <p
              style={{
                fontSize: `${fontSize}px`,
                lineHeight: 1.58,
                color: 'var(--fg-muted)',
                marginTop: '0.85rem',
                marginBottom: '0.85rem',
              }}
            >
              {locale === 'ru' ? activeCourse.excerptRu : activeCourse.excerptEn}
            </p>

            <pre className="vl-code-block">
              <code>{activeCourse.codeSnippet}</code>
            </pre>
          </div>

          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '0.5rem',
                flexWrap: 'wrap',
              }}
            >
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--fg-muted)' }}>
                {locale === 'ru'
                  ? `ПРОГРЕСС МОДУЛЕЙ: ${completedCount}/${activeCourse.modulesTotal} (${progressPct}%)`
                  : `MODULE PROGRESS: ${completedCount}/${activeCourse.modulesTotal} (${progressPct}%)`}
              </span>
              <button
                type="button"
                aria-pressed={isLessonDone}
                className={isLessonDone ? 'btn-primary btn-sm' : 'btn-ghost btn-sm'}
                onClick={toggleComplete}
              >
                <Check size={13} aria-hidden="true" />
                {isLessonDone
                  ? locale === 'ru'
                    ? 'Урок завершён'
                    : 'Lesson completed'
                  : locale === 'ru'
                    ? 'Отметить пройденным'
                    : 'Complete lesson'}
              </button>
            </div>

            <div
              className="vl-progress-track"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={locale === 'ru' ? 'Прогресс прохождения курса' : 'Course completion progress'}
            >
              <div
                className="vl-progress-fill"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="workbench-footer">
        <span>localStorage: theme + fontSize + scrollY</span>
        <a
          href={content.meta.lmsLiveUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--fg)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
        >
          lms-client-k1nz.onrender.com
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
