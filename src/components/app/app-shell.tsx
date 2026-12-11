import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { BarChart3, BarChart2, BookMarked, BookOpen, CheckCircle2, ChevronDown, ChevronUp, Circle, GraduationCap, LayoutDashboard, Library, Layers, Loader2, LogOut, SlidersHorizontal, Sparkles, Users } from "lucide-react";
import { useAuth } from "@/lib/auth";
import type { Role } from "@/lib/api/types";
import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { coursesApi, progressApi } from "@/lib/api/services";

const NAV: Record<Role, { to: string; label: string; icon: typeof BookOpen }[]> = {
  learner: [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/courses", label: "Courses", icon: BookOpen },
    { to: "/practice", label: "Practice", icon: Sparkles },
    { to: "/dictionary", label: "Dictionary", icon: BookMarked },
  ],
  instructor: [
    { to: "/instructor", label: "Instructor portal", icon: GraduationCap },
    { to: "/courses", label: "Catalogue", icon: BookOpen },
  ],
  admin: [
    { to: "/admin", label: "Admin portal", icon: BarChart3 },
    { to: "/courses", label: "Catalogue", icon: Library },
  ],
};

/** Signed-in layout. `roles` restricts access; the Django API enforces the same permissions server-side. */
export function AppShell({ children, roles, studyMode = false }: { children: ReactNode; roles?: Role[]; studyMode?: boolean }) {
  const { user, ready, logout } = useAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isCoursesRoute = pathname === "/courses" || pathname.startsWith("/courses/") || pathname.startsWith("/lessons/");
  const [coursesExpanded, setCoursesExpanded] = useState(isCoursesRoute);
  const { data: courses } = useQuery({ queryKey: ["courses"], queryFn: coursesApi.list });
  const { data: enrollments } = useQuery({ queryKey: ["enrollments"], queryFn: progressApi.enrollments });

  useEffect(() => {
    if (isCoursesRoute) setCoursesExpanded(true);
  }, [isCoursesRoute]);

  useEffect(() => {
    if (ready && !user) navigate({ to: "/login" });
  }, [ready, user, navigate]);

  if (!ready || !user) return <div className="grid min-h-screen place-items-center"><Loader2 className="h-6 w-6 animate-spin text-primary" aria-label="Loading" /></div>;
  if (roles && !roles.includes(user.role)) {
    return (
      <div className="grid min-h-screen place-items-center p-6 text-center">
        <div><Users className="mx-auto mb-3 h-8 w-8 text-primary" /><h1 className="text-xl font-bold">This area is for {roles.join(" / ")} accounts</h1>
        <p className="mt-2 text-muted-foreground">Log in with a different account to continue.</p>
        <Button className="mt-5" onClick={() => { logout(); navigate({ to: "/login" }); }}>Switch account</Button></div>
      </div>
    );
  }
  const courseSlug = pathname.startsWith("/courses/")
    ? pathname.replace("/courses/", "").replace(/\/$/, "")
    : undefined;
  const lessonMatch = pathname.match(/^\/lessons\/(\d+)/);
  const lessonCourse = lessonMatch
    ? courses?.find((course) => course.modules?.some((module) => module.lessons.some((lesson) => lesson.id === Number(lessonMatch[1]))))
    : undefined;
  const resolvedSlug = courseSlug ?? lessonCourse?.slug;
  const activeEnrollment = enrollments?.find((enrollment) => resolvedSlug
    ? enrollment.course.slug === resolvedSlug
    : true);
  const activeCourse = activeEnrollment?.course ?? lessonCourse ?? courses?.find((course) => resolvedSlug
    ? course.slug === resolvedSlug
    : true);
  const total = activeCourse?.modules?.reduce((sum, module) => sum + module.lessons.length, 0) ?? 0;
  const completedIds = new Set(activeEnrollment?.completed_lesson_ids ?? []);
  const completed = activeCourse?.modules?.flatMap((module) => module.lessons).filter((lesson) => completedIds.has(lesson.id)).length ?? 0;
  const progress = total ? Math.round(completed / total * 100) : 0;

  return (
    <div className="flex min-h-screen bg-background">
      <aside className={`sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border p-5 md:flex ${studyMode ? "bg-card" : "bg-sidebar"}`}>
        <Logo />
        {activeCourse && (
          <div className={`mt-6 rounded-lg ${studyMode ? "border border-border bg-background p-3 shadow-sm" : "px-1 py-2"}`}>
            <div className="flex items-center gap-2 text-xs font-semibold"><BarChart2 className="h-4 w-4 text-primary" /><span>Course progress</span><span className="ml-auto">{progress}%</span></div>
            <Progress value={progress} className="my-2 h-2" />
            <p className="text-xs text-muted-foreground">{completed} of {total} lessons completed</p>
          </div>
        )}
        <nav className="mt-3 flex flex-1 flex-col gap-1" aria-label="App">
          {NAV[user.role].map(({ to, label, icon: Icon }) => {
            const coursesItem = to === "/courses";
            return (
              <div key={to}>
                {coursesItem ? (
                  <div className={`flex items-center rounded-lg ${isCoursesRoute ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"}`}>
                    <Link to="/courses" onClick={() => setCoursesExpanded(true)} className="flex flex-1 items-center gap-3 px-3 py-2.5 text-sm font-medium">
                      <Icon className="h-4 w-4" aria-hidden /><span>{label}</span>
                    </Link>
                    <button type="button" onClick={() => setCoursesExpanded((expanded) => !expanded)} className="grid h-9 w-9 shrink-0 place-items-center rounded-md" aria-label={coursesExpanded ? "Collapse courses menu" : "Expand courses menu"} aria-expanded={coursesExpanded}>
                      {coursesExpanded ? <ChevronUp className="h-4 w-4" aria-hidden /> : <ChevronDown className="h-4 w-4" aria-hidden />}
                    </button>
                  </div>
                ) : (
                  <Link to={to as "/"} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground" activeProps={{ className: "bg-accent text-accent-foreground" }} activeOptions={{ exact: true }}>
                    <Icon className="h-4 w-4" aria-hidden />{label}
                  </Link>
                )}
                {coursesItem && coursesExpanded && user.role === "learner" && !studyMode && (
                  <div className="mt-1 max-h-[calc(100vh-19rem)] space-y-3 overflow-y-auto border-l border-border pl-3 pr-1">
                    {activeCourse && (
                      <>
                        <div className="space-y-1" aria-label="Course topics">
                          <p className="flex items-center gap-2 px-1 py-1 text-xs font-bold capitalize"><Layers className="h-4 w-4 text-primary" />{activeCourse.level} course · Topics</p>
                          {activeCourse.modules?.map((module) => (
                            <details key={module.id} open={module.lessons.some((lesson) => lesson.id === Number(pathname.split("/").pop()))} className="group border-t border-border pt-2">
                              <summary className="flex cursor-pointer list-none items-center gap-2 px-1 py-1 text-xs font-semibold [&::-webkit-details-marker]:hidden"><BookOpen className="h-4 w-4 text-primary" />{module.title}</summary>
                              <div className="mt-1 space-y-1">
                                {module.lessons.map((lesson) => (
                                  <Link key={lesson.id} to="/lessons/$lessonId" params={{ lessonId: String(lesson.id) }} className={`flex items-start gap-2 rounded-md px-2 py-1.5 text-xs ${lesson.id === Number(pathname.split("/").pop()) ? "bg-secondary text-primary" : "text-muted-foreground hover:bg-muted"}`}>
                                    {completedIds.has(lesson.id) ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-success" /> : <Circle className="h-3.5 w-3.5 shrink-0" />}
                                    {lesson.title}
                                  </Link>
                                ))}
                              </div>
                            </details>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
          {user.role === "learner" && (
            <Link to="/start" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground" activeProps={{ className: "bg-accent text-accent-foreground" }}>
              <SlidersHorizontal className="h-4 w-4" aria-hidden />Change starting level
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-3 border-t border-border pt-4">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">{user.first_name[0]}{user.last_name[0]}</div>
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{user.first_name} {user.last_name}</p><p className="truncate text-xs capitalize text-muted-foreground">{user.role}</p></div>
          <Button size="icon" variant="ghost" aria-label="Log out" onClick={() => { logout(); navigate({ to: "/login", replace: true }); }}><LogOut className="h-4 w-4" /></Button>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border bg-sidebar px-4 py-3 md:hidden">
          <Logo />
          <div className="flex gap-1">
            {NAV[user.role].map(({ to, label, icon: Icon }) => <Button key={to} asChild size="icon" variant="ghost" aria-label={label}><Link to={to as "/"}><Icon className="h-4 w-4" /></Link></Button>)}
            <Button size="icon" variant="ghost" aria-label="Log out" onClick={() => { logout(); navigate({ to: "/login", replace: true }); }}><LogOut className="h-4 w-4" /></Button>
          </div>
        </header>
        <main id="main" className={`mx-auto w-full flex-1 p-4 sm:p-8 ${studyMode ? "max-w-none" : "max-w-6xl"}`}>{children}</main>
      </div>
    </div>
  );
}

export function PageTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1>{subtitle && <p className="mt-1 text-muted-foreground">{subtitle}</p>}</div>
      {action}
    </div>
  );
}

export function StatCard({ icon: Icon, label, value, hint }: { icon: typeof BookOpen; label: string; value: string | number; hint?: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <div className="flex items-center gap-2 text-sm text-muted-foreground"><Icon className="h-4 w-4 text-primary" aria-hidden />{label}</div>
      <p className="mt-2 text-3xl font-extrabold">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
