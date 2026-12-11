import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, BookOpen, CalendarDays, Eye, Pencil, Plus, Search, Users } from "lucide-react";
import { TeacherPortalShell } from "@/components/app/teacher-portal-shell";
import { TeacherStatusPill } from "@/components/app/teacher-status-pill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { teacherDemoModules } from "@/lib/teacher-demo-data";

export const Route = createFileRoute("/instructor/modules/$moduleId")({
  head: () => ({ meta: [{ title: "Module Details — UGSL Teacher Portal" }] }),
  component: TeacherModuleDetails,
});

function TeacherModuleDetails() {
  const { moduleId } = Route.useParams();
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const module = teacherDemoModules.find((item) => item.id === moduleId);
  const lessons = useMemo(() => (module?.lessons ?? []).filter((lesson) => lesson.title.toLowerCase().includes(query.toLowerCase())), [module, query]);

  return (
    <TeacherPortalShell active="modules" pageTitle={module?.title ?? "Module Details"}>
      <Link to="/instructor/modules" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" aria-hidden />My Modules</Link>
      {!module ? (
        <div className="mt-6 rounded-xl border border-border bg-card p-8 text-center">
          <h1 className="text-xl font-bold">Module not found</h1>
          <p className="mt-2 text-sm text-muted-foreground">This demo module is unavailable.</p>
        </div>
      ) : (
        <>
          <section className="mt-5 rounded-xl border border-border bg-card p-5 shadow-soft sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold capitalize text-primary">{module.level}</span>
                <h1 className="mt-3 text-2xl font-extrabold">{module.title}</h1>
                <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{module.description}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setNotice("Module editing is not enabled in the demo preview.")}><Pencil aria-hidden />Edit Module</Button>
                <Button variant="outline" disabled title="Lesson builder is not included in this demo preview"><Plus aria-hidden />Create New Lesson</Button>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-5 border-t border-border pt-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><BookOpen className="h-4 w-4" aria-hidden />{module.lessons.length} Lessons</span>
              <span className="flex items-center gap-2"><Users className="h-4 w-4" aria-hidden />{module.lessons.reduce((total, lesson) => total + (lesson.learnersReached ?? 0), 0).toLocaleString()} Learners reached</span>
              <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4" aria-hidden />Updated {module.lastUpdated}</span>
            </div>
          </section>

          <section className="mt-5 overflow-hidden rounded-xl border border-border bg-card shadow-soft">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border p-5">
              <div><h2 className="text-lg font-bold">Module Lessons</h2><p className="mt-1 text-sm text-muted-foreground">Review lesson order, publication status, and learner reach.</p></div>
              <label className="relative w-full sm:max-w-xs"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden /><Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search lessons in module..." aria-label="Search lessons in module" className="pl-9" /></label>
            </div>
            {notice && <p role="status" className="border-b border-border bg-secondary p-3 text-sm text-muted-foreground">{notice}</p>}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="bg-muted/50 text-[11px] uppercase tracking-wide text-muted-foreground">
                  <tr>{["Order", "Lesson title", "Status", "Learners reached", "Last updated", "Actions"].map((item) => <th key={item} className="px-4 py-3 font-semibold">{item}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {lessons.map((lesson) => (
                    <tr key={lesson.id} className="hover:bg-muted/30">
                      <td className="px-4 py-4">{module.lessons.indexOf(lesson) + 1}</td>
                      <td className="px-4 py-4 font-medium">{lesson.title}</td>
                      <td className="px-4 py-4"><TeacherStatusPill status={lesson.status} /></td>
                      <td className="px-4 py-4">{lesson.learnersReached?.toLocaleString() ?? "—"}</td>
                      <td className="px-4 py-4 text-muted-foreground">{lesson.lastUpdated}</td>
                      <td className="px-4 py-4"><Button size="sm" variant="outline" onClick={() => setNotice("Lesson editor and preview are coming in a later demo phase.")}>{lesson.status === "Published" ? <Eye aria-hidden /> : <Pencil aria-hidden />}{lesson.status === "Published" ? "View" : "Edit"}</Button></td>
                    </tr>
                  ))}
                  {lessons.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">No lessons match your search.</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t border-border px-5 py-3 text-xs text-muted-foreground"><span>Showing {lessons.length} of {module.lessons.length} lessons</span><Link to="/instructor/modules" className="font-semibold text-primary">Back to modules</Link></div>
          </section>
          <p className="mt-4 text-xs text-muted-foreground">Demo module data is for preview only; edits and submissions are not saved.</p>
        </>
      )}
    </TeacherPortalShell>
  );
}
