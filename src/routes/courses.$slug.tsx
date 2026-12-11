import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Clock, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AppShell } from "@/components/app/app-shell";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { coursesApi, progressApi } from "@/lib/api/services";
import { courseImage } from "@/lib/course-images";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/courses/$slug")({
  head: () => ({ meta: [{ title: "Course overview — UGSL" }, { name: "description", content: "Explore your Ugandan Sign Language course topics and start your first lesson." }, { property: "og:title", content: "Course overview — UGSL" }, { property: "og:description", content: "Explore course topics and start learning Ugandan Sign Language." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: CourseDetail,
});

function CourseDetail() {
  const { slug } = Route.useParams();
  const { user } = useAuth();
  const { data: course, isLoading, isError, error } = useQuery({ queryKey: ["course", slug], queryFn: () => coursesApi.detail(slug) });
  const { data: enrollments } = useQuery({ queryKey: ["enrollments"], queryFn: progressApi.enrollments, enabled: user?.role === "learner" });
  const done = new Set(enrollments?.find((e) => e.course.slug === slug)?.completed_lesson_ids ?? []);
  if (isLoading) return <div className="min-h-screen"><SiteHeader /><Skeleton className="m-8 h-64" /></div>;
  if (isError) {
    const errorPanel = <div role="alert" className="m-8 rounded-xl border border-destructive/30 bg-destructive/5 p-5 text-sm text-destructive">Could not load this course: {error instanceof Error ? error.message : "Please try again."}</div>;
    return user?.role === "learner"
      ? <AppShell roles={["learner"]}>{errorPanel}</AppShell>
      : <div className="min-h-screen"><SiteHeader /><main id="main">{errorPanel}</main><SiteFooter /></div>;
  }
  if (!course || !course.is_published) {
    const notFound = <div className="mx-auto max-w-6xl p-8"><h1 className="text-2xl font-bold">Course not found</h1><Link to="/courses" className="mt-4 inline-block text-primary">Back to courses</Link></div>;
    return user?.role === "learner"
      ? <AppShell roles={["learner"]}>{notFound}</AppShell>
      : <div className="min-h-screen"><SiteHeader /><main id="main">{notFound}</main><SiteFooter /></div>;
  }
  const modules = [...(course.modules ?? [])].sort((a, b) => a.order - b.order);
  const first = modules[0]?.lessons.slice().sort((a, b) => a.order - b.order)[0];
  const content = (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link to="/courses" className="text-sm font-semibold text-primary">← Back to courses</Link>
      <header className="mt-4 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div><p className="text-xs font-bold uppercase text-primary">{course.level} course</p><h1 className="mt-2 text-3xl font-bold">{course.title}</h1><p className="mt-2 text-muted-foreground">{course.subtitle}</p></div>
        <div className="flex gap-4 text-sm text-muted-foreground"><span className="flex items-center gap-2"><Clock className="h-4 w-4" />{course.duration_hours} hours</span><span className="flex items-center gap-2"><PlayCircle className="h-4 w-4" />{course.lessons_count} lessons</span></div>
      </header>
      <section className="py-8">
        <div className="h-64 w-full overflow-hidden rounded-2xl sm:h-96"><img src={courseImage(slug)} alt="" className="h-full w-full object-cover object-[center_25%]" /></div>
        <p className="mt-8 text-xs font-bold uppercase text-primary">Overview</p>
        <h2 className="mt-3 text-2xl font-bold">What you’ll learn</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{course.description}</p>
      </section>
      <section className="border-t border-border py-8">
        <h2 className="text-2xl font-bold">Modules and lessons</h2>
        <p className="mt-2 text-sm text-muted-foreground">Explore the course outline. Lesson materials are available in the learner workspace.</p>
        <div className="mt-5 space-y-3">
          {modules.map((module) => (
            <details key={module.id} className="rounded-xl border border-border bg-card">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-semibold [&::-webkit-details-marker]:hidden">
                <span>{module.title}</span><span className="text-sm font-normal text-muted-foreground">{module.lessons.length} lessons</span>
              </summary>
              <ol className="divide-y divide-border border-t border-border">
                {[...module.lessons].sort((a, b) => a.order - b.order).map((lesson, index) => (
                  <li key={lesson.id} className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="font-medium">{index + 1}. {lesson.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{lesson.description ?? "Lesson description coming soon."}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{lesson.duration_minutes} min</p>
                    </div>
                    {user?.role === "learner"
                      ? <Button asChild size="sm" variant="outline"><Link to="/lessons/$lessonId" params={{ lessonId: String(lesson.id) }}>Open lesson</Link></Button>
                      : <span className="text-xs text-muted-foreground">Sign in as a learner to start</span>}
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-secondary/50 p-5">
          <p className="text-sm text-muted-foreground">Browsing the course outline does not grant access to lesson materials.</p>
          {user?.role === "learner" && first
            ? <Button asChild variant="emphasis"><Link to="/lessons/$lessonId" params={{ lessonId: String(first.id) }}><PlayCircle />Start learning</Link></Button>
            : <Button asChild variant="emphasis"><Link to="/join">Sign up to learn</Link></Button>}
        </div>
        {done.size > 0 && <p className="mt-4 flex items-center gap-2 text-sm text-success"><CheckCircle2 className="h-4 w-4" />{done.size} lessons completed</p>}
      </section>
    </div>
  );
  return user?.role === "learner"
    ? <AppShell roles={["learner"]}>{content}</AppShell>
    : <div className="min-h-screen"><SiteHeader /><main id="main">{content}</main><SiteFooter /></div>;
}
