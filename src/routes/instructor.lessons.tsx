import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { TeacherPortalShell } from "@/components/app/teacher-portal-shell";
import { TeacherStatusPill } from "@/components/app/teacher-status-pill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { teacherDemoModules } from "@/lib/teacher-demo-data";

export const Route = createFileRoute("/instructor/lessons")({
  head: () => ({ meta: [{ title: "My Lessons — UGSL Teacher Portal" }] }),
  component: TeacherLessons,
});

function TeacherLessons() {
  const [query, setQuery] = useState("");
  const lessons = useMemo(() => teacherDemoModules.flatMap((module) =>
    module.lessons.map((lesson) => ({ ...lesson, module })),
  ).filter(({ title, module }) =>
    `${title} ${module.title} ${module.level}`.toLowerCase().includes(query.toLowerCase()),
  ), [query]);

  return (
    <TeacherPortalShell active="lessons" pageTitle="My Lessons">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold sm:text-3xl">My Lessons</h1>
        <p className="mt-1 text-sm text-muted-foreground">Search your sample lessons and check their current review status.</p>
      </div>
      <section className="overflow-hidden rounded-xl border border-border bg-card shadow-soft">
        <div className="border-b border-border p-5">
          <label className="relative block w-full sm:max-w-sm"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden /><Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search lessons..." aria-label="Search lessons" className="pl-9" /></label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-muted/50 text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>{["Lesson title", "Level", "Module", "Status", "Learners reached", "Actions"].map((item) => <th key={item} className="px-4 py-3 font-semibold">{item}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-border">
              {lessons.map(({ id, title, status, learnersReached, module }) => (
                <tr key={id} className="hover:bg-muted/30">
                  <td className="px-4 py-4 font-medium">{title}</td>
                  <td className="px-4 py-4 capitalize">{module.level}</td>
                  <td className="px-4 py-4">{module.title}</td>
                  <td className="px-4 py-4"><TeacherStatusPill status={status} /></td>
                  <td className="px-4 py-4">{learnersReached?.toLocaleString() ?? "—"}</td>
                  <td className="px-4 py-4"><Button asChild size="sm" variant="outline"><Link to="/instructor/modules/$moduleId" params={{ moduleId: module.id }}>View module</Link></Button></td>
                </tr>
              ))}
              {lessons.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">No lessons match your search.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
      <p className="mt-4 text-xs text-muted-foreground">Demo lesson data is for preview only; changes are not persisted.</p>
    </TeacherPortalShell>
  );
}
