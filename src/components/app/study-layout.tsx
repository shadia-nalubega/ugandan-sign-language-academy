import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Circle, Clock3, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/app/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Course, Level } from "@/lib/api/types";
import { Progress } from "@/components/ui/progress";

export function StudyLayout({
  title,
  subtitle,
  level,
  backTo,
  backLabel,
  children,
  sidebar,
}: {
  title: string;
  subtitle?: string;
  level: Level;
  backTo: "/courses" | { to: "/courses/$slug"; params: { slug: string } };
  backLabel: string;
  children: ReactNode;
  sidebar: ReactNode;
}) {
  return (
    <AppShell roles={["learner"]} studyMode>
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="text-sm text-muted-foreground">
              <Link to="/courses" className="hover:text-primary">
                Courses
              </Link>
              <span className="mx-2">/</span>
              <span className="text-foreground">{title}</span>
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
              <Badge variant="secondary" className="capitalize">
                {level}
              </Badge>
            </div>
            {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
          </div>
          <Button asChild variant="outline" size="sm">
            {typeof backTo === "string" ? (
              <Link to={backTo}>
                <ArrowLeft className="h-4 w-4" />
                {backLabel}
              </Link>
            ) : (
              <Link to={backTo.to} params={backTo.params}>
                <ArrowLeft className="h-4 w-4" />
                {backLabel}
              </Link>
            )}
          </Button>
        </div>
        <div className="grid gap-6 py-6 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start">
          <div className="min-w-0">{children}</div>
          <aside className="space-y-4">{sidebar}</aside>
        </div>
      </div>
    </AppShell>
  );
}

export function CoursePlaylist({
  course,
  activeLessonId,
  completedLessonIds,
}: {
  course: Course;
  activeLessonId?: number;
  completedLessonIds: Set<number>;
}) {
  const lessons = course.modules?.flatMap((module) => module.lessons) ?? [];
  const completed = lessons.filter((lesson) => completedLessonIds.has(lesson.id)).length;
  const progress = lessons.length ? Math.round((completed / lessons.length) * 100) : 0;

  return (
    <>
      <section className="rounded-xl border border-border bg-card p-4 shadow-soft">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-bold">Practice</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Build confidence with interactive UGSL exercises.
            </p>
          </div>
          <Sparkles className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
        </div>
        <Button asChild variant="outline" className="mt-4 w-full">
          <Link to="/practice">Open practice room</Link>
        </Button>
      </section>

      <section className="overflow-hidden rounded-xl border border-border bg-card shadow-soft">
        <div className="border-b border-border p-4">
          <h2 className="font-bold">Lesson playlist</h2>
          <p className="mt-1 text-sm text-muted-foreground">Course content</p>
          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {completed} of {lessons.length} lessons complete
            </span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="mt-2 h-1.5" />
        </div>
        <div className="max-h-[34rem] space-y-4 overflow-y-auto p-3">
          {course.modules?.map((module) => (
            <section key={module.id} aria-label={module.title}>
              <h3 className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {module.title}
              </h3>
              <ol className="space-y-1">
                {module.lessons.map((lesson) => {
                  const isActive = lesson.id === activeLessonId;
                  const isComplete = completedLessonIds.has(lesson.id);
                  return (
                    <li key={lesson.id}>
                      <Link
                        to="/lessons/$lessonId"
                        params={{ lessonId: String(lesson.id) }}
                        aria-current={isActive ? "step" : undefined}
                        className={`flex items-start gap-3 rounded-lg px-2.5 py-2.5 text-sm transition-colors ${
                          isActive ? "bg-secondary text-primary" : "text-foreground hover:bg-muted"
                        }`}
                      >
                        <span className="mt-0.5 shrink-0">
                          {isComplete ? (
                            <CheckCircle2 className="h-4 w-4 text-success" aria-label="Completed" />
                          ) : isActive ? (
                            <Play className="h-4 w-4 fill-current" aria-label="Now playing" />
                          ) : (
                            <Circle
                              className="h-4 w-4 text-muted-foreground"
                              aria-label="Not started"
                            />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block leading-snug">{lesson.title}</span>
                          <span className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock3 className="h-3 w-3" />
                            {lesson.duration_minutes} min
                            {isActive && <span className="ml-1">· Now playing</span>}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
