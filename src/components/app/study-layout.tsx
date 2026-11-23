import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import type { Course } from "@/lib/api/types";
import { Logo } from "@/components/site/logo";
import { Progress } from "@/components/ui/progress";

export function StudyLayout({ course, completed, currentId, children }: { course: Course; completed: Set<number>; currentId?: number; children: ReactNode }) {
  const total = course.modules?.reduce((n, m) => n + m.lessons.length, 0) ?? 0;
  const count = course.modules?.flatMap((m) => m.lessons).filter((l) => completed.has(l.id)).length ?? 0;
  return <div className="min-h-screen bg-background lg:flex">
    <aside className="border-b border-border bg-sidebar p-5 lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
      <Logo /><div className="mt-6"><div className="flex justify-between text-xs font-semibold"><span>Course progress</span><span>{total ? Math.round(count / total * 100) : 0}%</span></div><Progress value={total ? count / total * 100 : 0} className="my-3 h-2" /><p className="text-xs text-muted-foreground">{count} of {total} lessons completed</p></div>
      <details className="mt-6" open><summary className="cursor-pointer text-sm font-bold capitalize">{course.level} course · Topics</summary><nav className="mt-4" aria-label="Course topics">{course.modules?.map((module) => <details key={module.id} open={module.lessons.some((l) => l.id === currentId)} className="border-t border-border py-3"><summary className="cursor-pointer text-sm font-semibold">{module.title}</summary><div className="mt-2 space-y-1">{module.lessons.map((lesson) => <Link key={lesson.id} to="/lessons/$lessonId" params={{ lessonId: String(lesson.id) }} className={`flex items-start gap-2 rounded-md p-2 text-xs ${lesson.id === currentId ? "bg-secondary text-primary" : "text-muted-foreground hover:bg-muted"}`}>
        {completed.has(lesson.id) ? <CheckCircle2 className="h-4 w-4 shrink-0 text-success" /> : <Circle className="h-4 w-4 shrink-0" />}{lesson.title}
      </Link>)}</div></details>)}</nav></details>
      <Link to="/start" className="mt-6 block text-sm text-primary">← Change starting level</Link><Link to="/practice" className="mt-3 block text-sm text-primary">Practice room →</Link>
    </aside>
    <main id="main" className="mx-auto min-w-0 w-full max-w-6xl p-4 sm:p-8">{children}</main>
  </div>;
}