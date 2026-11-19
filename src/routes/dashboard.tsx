import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, Clock, Flame, Hand, PlayCircle, Sparkles } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import { AppShell, PageTitle, StatCard } from "@/components/app/app-shell";
import { CourseCard } from "@/components/app/course-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { coursesApi, progressApi } from "@/lib/api/services";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "My learning — UGSL" }, { name: "description", content: "Your UGSL dashboard: streak, progress and recommended lessons." }, { property: "og:title", content: "My learning — UGSL" }, { property: "og:description", content: "Your UGSL dashboard: streak, progress and recommended lessons." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <AppShell roles={["learner"]}><Dashboard /></AppShell>,
});

function Dashboard() {
  const { user } = useAuth();
  const stats = useQuery({ queryKey: ["stats"], queryFn: progressApi.stats });
  const enrollments = useQuery({ queryKey: ["enrollments"], queryFn: progressApi.enrollments });
  const courses = useQuery({ queryKey: ["courses"], queryFn: coursesApi.list });
  const paths = useQuery({ queryKey: ["paths"], queryFn: coursesApi.paths });
  const current = enrollments.data?.[0];
  const enrolledSlugs = new Set(enrollments.data?.map((e) => e.course.slug));

  return (
    <>
      <section className="relative mb-8 overflow-hidden rounded-3xl bg-brand-gradient p-8 text-primary-foreground shadow-elevated">
        <Hand className="absolute -right-6 -top-6 h-40 w-40 opacity-10" aria-hidden />
        <p className="text-sm opacity-80">Welcome back</p>
        <h1 className="mt-1 text-3xl font-extrabold">Mwasuze mutya, {user?.first_name}! 👋</h1>
        <p className="mt-2 max-w-lg opacity-90">You're on a {stats.data?.streak_days ?? "…"}-day streak. Ten minutes today keeps it going.</p>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft lg:col-span-2">
          <p className="text-sm font-semibold text-primary">Continue learning</p>
          {current ? (<>
            <h2 className="mt-1 text-xl font-bold">{current.course.title}</h2>
            <p className="text-sm text-muted-foreground">{current.course.subtitle}</p>
            <div className="mt-5 flex items-center gap-3"><Progress value={current.progress_percent} className="h-2.5 flex-1" aria-label="Course progress" /><span className="text-sm font-semibold">{current.progress_percent}%</span></div>
            {current.last_lesson_id && <Button asChild className="mt-5"><Link to="/lessons/$lessonId" params={{ lessonId: String(current.last_lesson_id) }}><PlayCircle className="mr-1 h-4 w-4" />Resume lesson</Link></Button>}
          </>) : <Skeleton className="mt-3 h-24" />}
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <p className="text-sm font-semibold">This week</p>
          <div className="mt-3 h-36">
            <ResponsiveContainer><BarChart data={stats.data?.weekly_activity ?? []}><XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} /><Tooltip cursor={{ fill: "var(--muted)" }} /><Bar dataKey="minutes" fill="var(--primary)" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Flame} label="Day streak" value={stats.data?.streak_days ?? "–"} />
        <StatCard icon={Clock} label="Hours learned" value={stats.data?.hours_learned ?? "–"} />
        <StatCard icon={Hand} label="Signs mastered" value={stats.data?.signs_mastered ?? "–"} />
        <StatCard icon={BookOpen} label="Lessons done" value={stats.data?.lessons_completed ?? "–"} />
      </div>

      <section className="mt-10">
        <PageTitle title="My learning paths" action={<Button asChild variant="outline"><Link to="/practice"><Sparkles className="mr-1 h-4 w-4" />Practise now</Link></Button>} />
        <div className="grid gap-4 md:grid-cols-2">
          {enrollments.data?.map((e) => (
            <Link key={e.course.id} to="/courses/$slug" params={{ slug: e.course.slug }} className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:border-primary/40">
              <div className="flex justify-between"><h3 className="font-bold">{e.course.title}</h3><span className="text-sm font-semibold text-primary">{e.progress_percent}%</span></div>
              <Progress value={e.progress_percent} className="mt-3 h-2" />
              <p className="mt-2 text-xs text-muted-foreground">{e.completed_lesson_ids.length} of {e.course.lessons_count} lessons completed</p>
            </Link>
          ))}
          {paths.data?.slice(0, 2).map((p) => (
            <div key={p.id} className="rounded-2xl border border-dashed border-border p-5"><p className="text-xs font-semibold uppercase text-muted-foreground">Path · {p.audience}</p><h3 className="font-bold">{p.title}</h3><p className="text-sm text-muted-foreground">{p.description}</p></div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <PageTitle title="Recommended for you" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.data?.filter((c) => !enrolledSlugs.has(c.slug)).slice(0, 3).map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
      </section>
    </>
  );
}
