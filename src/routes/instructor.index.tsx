import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  FileText,
  Lightbulb,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TeacherPortalShell } from "@/components/app/teacher-portal-shell";
import { TeacherStatusPill } from "@/components/app/teacher-status-pill";

export const Route = createFileRoute("/instructor/")({
  head: () => ({ meta: [{ title: "Teacher Dashboard — UGSL" }, { name: "description", content: "Demo teacher portal dashboard for managing UGSL learning content." }] }),
  component: TeacherDashboard,
});

const dashboardLessons = [
  { title: "Polite Greetings & Introductions", level: "Beginner", module: "Greetings & Basics", date: "Dec 08, 2026", status: "Published" as const, moduleId: "greetings" },
  { title: "Family Members & Relationships", level: "Beginner", module: "Everyday Life", date: "Dec 10, 2026", status: "Pending Review" as const, moduleId: "family" },
  { title: "Meal Times & Ugandan Foods", level: "Intermediate", module: "Culture & Food", date: "Dec 05, 2026", status: "Changes Requested" as const, moduleId: "meals" },
  { title: "Numbers 1 to 100 in Context", level: "Beginner", module: "Numbers & Counting", date: "Dec 11, 2026", status: "Draft" as const, moduleId: "numbers" },
];

const metrics = [
  { label: "Total Lessons", value: "24", icon: BookOpen },
  { label: "Published", value: "16", icon: CheckCircle2, color: "text-success" },
  { label: "Pending Review", value: "3", icon: Clock3, color: "text-warm" },
  { label: "Drafts", value: "5", icon: FileText },
  { label: "Learners Reached", value: "1,420", icon: Users },
];

function TeacherDashboard() {
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const visibleLessons = dashboardLessons.filter((lesson) =>
    `${lesson.title} ${lesson.module} ${lesson.level}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <TeacherPortalShell active="dashboard" pageTitle="Dashboard">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">Welcome back, Grace</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage your Ugandan Sign Language lessons and curriculum modules.</p>
        </div>
        <Button onClick={() => setNotice("The lesson builder is not part of this demo preview yet.")}>
          <Plus aria-hidden />Create New Lesson
        </Button>
      </div>
      <p className="mb-5 text-xs text-muted-foreground">Demo preview — lesson and review data is sample content and is not saved to a teacher account.</p>
      {notice && <p role="status" className="mb-4 rounded-lg bg-secondary p-3 text-sm text-muted-foreground">{notice}</p>}

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5" aria-label="Teacher statistics">
        {metrics.map(({ label, value, icon: Icon, color }) => (
          <article key={label} className="rounded-xl border border-border bg-card p-4 shadow-soft">
            <div className="flex items-center justify-between text-sm text-muted-foreground"><span>{label}</span><Icon className={`h-4 w-4 ${color ?? "text-primary"}`} aria-hidden /></div>
            <p className="mt-3 text-2xl font-extrabold">{value}</p>
            {label === "Total Lessons" && <p className="mt-1 text-xs text-muted-foreground">↗ 10% this month</p>}
            {label === "Published" && <p className="mt-1 text-xs text-success">↗ On track</p>}
          </article>
        ))}
      </section>

      <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
        <section className="overflow-hidden rounded-xl border border-border bg-card shadow-soft">
          <div className="border-b border-border p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><h2 className="text-lg font-bold">My Lessons</h2><p className="mt-1 text-sm text-muted-foreground">Manage your curriculum and review lesson status.</p></div>
              <Button asChild size="sm" variant="outline"><Link to="/instructor/lessons">View all lessons<ArrowUpRight aria-hidden /></Link></Button>
            </div>
            <div className="relative mt-4 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search lessons..." aria-label="Search lessons" className="pl-9" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-muted/50 text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>{["Lesson title", "Level", "Module", "Last updated", "Status", "Actions"].map((item) => <th key={item} className="px-4 py-3 font-semibold">{item}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visibleLessons.map((lesson) => (
                  <tr key={lesson.title} className="hover:bg-muted/30">
                    <td className="px-4 py-4 font-medium">{lesson.title}</td>
                    <td className="px-4 py-4">{lesson.level}</td>
                    <td className="px-4 py-4">{lesson.module}</td>
                    <td className="px-4 py-4 text-muted-foreground">{lesson.date}</td>
                    <td className="px-4 py-4"><TeacherStatusPill status={lesson.status} /></td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        <Button asChild size="sm" variant="outline"><Link to="/instructor/modules/$moduleId" params={{ moduleId: lesson.moduleId }}>View</Link></Button>
                        <Button size="icon" variant="ghost" aria-label={`More actions for ${lesson.title}`} onClick={() => setNotice("Lesson editing is not enabled in this demo preview.")}><MoreHorizontal aria-hidden /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {visibleLessons.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">No lessons match your search.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border px-5 py-3 text-xs text-muted-foreground">
            <span>Showing {visibleLessons.length} of 24 lessons</span><div className="flex gap-3"><span>Previous</span><span className="font-bold text-foreground">1</span><span>2</span><span>3</span><span>Next</span></div>
          </div>
        </section>

        <aside className="rounded-xl border border-border bg-card p-5 shadow-soft">
          <div className="flex items-center gap-2"><Lightbulb className="h-4 w-4 text-primary" aria-hidden /><h2 className="font-bold">UGSL AI Lesson Assistant</h2><span className="ml-auto rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">BETA</span></div>
          <p className="mt-3 text-sm text-muted-foreground">Draft, structure, and refine curriculum materials. This demo shows the assistant panel only; it does not generate content.</p>
          <div className="mt-4 rounded-lg border border-warm/40 bg-warm/10 p-3 text-xs leading-relaxed">
            <strong>Important:</strong> AI can assist with text structure, learning objectives, and quiz wording. Teachers record all sign video demonstrations.
          </div>
          <h3 className="mt-5 text-sm font-bold">Quick Actions</h3>
          <div className="mt-3 space-y-2">
            {["Draft lesson intro", "Generate quiz questions", "Suggest tryout scenarios"].map((item) => (
              <Button key={item} size="sm" variant="outline" className="w-full" onClick={() => setNotice("AI generation is not connected in this demo preview.")}><Plus aria-hidden />{item}</Button>
            ))}
          </div>
          <div className="mt-5 border-t border-border pt-4 text-xs text-muted-foreground">
            <p className="font-semibold text-foreground">Recent activity</p>
            <p className="mt-2">Lesson objectives for “Polite Greetings”</p><p className="mt-1">Quiz draft for “Family Members”</p>
          </div>
          <div className="mt-5">
            <Button asChild variant="link" className="px-0"><Link to="/instructor/modules">Explore your modules<Pencil aria-hidden /></Link></Button>
          </div>
        </aside>
      </div>
    </TeacherPortalShell>
  );
}

