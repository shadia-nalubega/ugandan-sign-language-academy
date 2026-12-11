import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowUpRight, BookOpen, Clock3, Plus, Search } from "lucide-react";
import { TeacherPortalShell } from "@/components/app/teacher-portal-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { teacherDemoModules } from "@/lib/teacher-demo-data";

export const Route = createFileRoute("/instructor/modules/")({
  head: () => ({ meta: [{ title: "My Modules — UGSL Teacher Portal" }] }),
  component: TeacherModules,
});

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"] as const;

function TeacherModules() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<(typeof levels)[number]>("All Levels");
  const [notice, setNotice] = useState("");
  const modules = useMemo(() => teacherDemoModules.filter((module) =>
    (level === "All Levels" || module.level === level.toLowerCase())
    && `${module.title} ${module.description}`.toLowerCase().includes(query.toLowerCase()),
  ), [level, query]);

  return (
    <TeacherPortalShell active="modules" pageTitle="My Modules">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-2xl font-extrabold sm:text-3xl">My Modules</h1><p className="mt-1 text-sm text-muted-foreground">Organise your Ugandan Sign Language curriculum by proficiency level.</p></div>
        <Button asChild><Link to="/instructor/modules/new"><Plus aria-hidden />Create New Module</Link></Button>
      </div>
      <div className="mb-5 flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden /><Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search modules..." aria-label="Search modules" className="pl-9" /></div>
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filter modules by level">
          {levels.map((item) => <Button key={item} size="sm" variant={level === item ? "secondary" : "ghost"} onClick={() => setLevel(item)} aria-pressed={level === item}>{item}</Button>)}
        </div>
        {notice && <p role="status" className="mb-4 rounded-lg bg-secondary p-3 text-sm text-muted-foreground">{notice}</p>}
      </div>

      <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {modules.map((module) => {
          const published = module.lessons.filter((lesson) => lesson.status === "Published").length;
          const pending = module.lessons.filter((lesson) => lesson.status === "Pending Review").length;
          const drafts = module.lessons.filter((lesson) => lesson.status === "Draft").length;
          const progress = Math.round(published / module.lessons.length * 100);
          return (
            <article key={module.id} className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold capitalize text-primary">{module.level}</span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground"><BookOpen className="h-3.5 w-3.5" aria-hidden />{module.lessons.length} lessons</span>
              </div>
              <h2 className="mt-4 text-lg font-bold">{module.title}</h2>
              <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{module.description}</p>
              <div className="mt-4 rounded-lg bg-muted/50 p-3">
                <div className="flex items-center justify-between gap-2 text-xs"><span className="font-semibold">{module.lessons.length} Lessons</span><span className="text-muted-foreground">{published} Published · {pending} In review · {drafts} Draft</span></div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border"><div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} /></div>
                <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground"><Clock3 className="h-3 w-3" aria-hidden />Last updated: {module.lastUpdated}</p>
              </div>
              <div className="mt-4 flex gap-2">
                <Button asChild variant="outline" className="flex-1"><Link to="/instructor/modules/$moduleId" params={{ moduleId: module.id }}>View Lessons<ArrowUpRight aria-hidden /></Link></Button>
                <Button variant="outline" className="flex-1" onClick={() => setNotice("Module editing is not enabled in this demo preview.")}>Edit Module</Button>
              </div>
            </article>
          );
        })}
      </div>
      {modules.length === 0 && <p className="py-12 text-center text-muted-foreground">No modules match those filters.</p>}
      <p className="mt-6 text-xs text-muted-foreground">Demo module data is for preview only; changes are not persisted.</p>
    </TeacherPortalShell>
  );
}
