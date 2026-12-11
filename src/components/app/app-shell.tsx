import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  BarChart3,
  BarChart2,
  BookMarked,
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Library,
  Loader2,
  LogOut,
  SlidersHorizontal,
  Sparkles,
  Users,
} from "lucide-react";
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
export function AppShell({ children, roles }: { children: ReactNode; roles?: Role[] }) {
  const { user, ready, logout } = useAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isCoursesRoute =
    pathname === "/courses" || pathname.startsWith("/courses/") || pathname.startsWith("/lessons/");
  const { data: courses } = useQuery({ queryKey: ["courses"], queryFn: coursesApi.list });
  const { data: enrollments } = useQuery({
    queryKey: ["enrollments"],
    queryFn: progressApi.enrollments,
  });

  useEffect(() => {
    if (ready && !user) navigate({ to: "/login" });
  }, [ready, user, navigate]);

  if (!ready || !user)
    return (
      <div className="grid min-h-screen place-items-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" aria-label="Loading" />
      </div>
    );
  if (roles && !roles.includes(user.role)) {
    return (
      <div className="grid min-h-screen place-items-center p-6 text-center">
        <div>
          <Users className="mx-auto mb-3 h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold">This area is for {roles.join(" / ")} accounts</h1>
          <p className="mt-2 text-muted-foreground">Log in with a different account to continue.</p>
          <Button
            className="mt-5"
            onClick={() => {
              logout();
              navigate({ to: "/login" });
            }}
          >
            Switch account
          </Button>
        </div>
      </div>
    );
  }
  const courseSlug = pathname.startsWith("/courses/")
    ? pathname.replace("/courses/", "").replace(/\/$/, "")
    : undefined;
  const lessonMatch = pathname.match(/^\/lessons\/(\d+)/);
  const lessonCourse = lessonMatch
    ? courses?.find((course) =>
        course.modules?.some((module) =>
          module.lessons.some((lesson) => lesson.id === Number(lessonMatch[1])),
        ),
      )
    : undefined;
  const resolvedSlug = courseSlug ?? lessonCourse?.slug;
  const activeEnrollment = enrollments?.find((enrollment) =>
    resolvedSlug ? enrollment.course.slug === resolvedSlug : true,
  );
  const activeCourse =
    activeEnrollment?.course ??
    lessonCourse ??
    courses?.find((course) => (resolvedSlug ? course.slug === resolvedSlug : true));
  const total = activeCourse?.modules?.reduce((sum, module) => sum + module.lessons.length, 0) ?? 0;
  const completedIds = new Set(activeEnrollment?.completed_lesson_ids ?? []);
  const completed =
    activeCourse?.modules
      ?.flatMap((module) => module.lessons)
      .filter((lesson) => completedIds.has(lesson.id)).length ?? 0;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-sidebar p-5 md:flex">
        <Logo />
        {activeCourse && (
          <div className="mt-6 rounded-lg px-1 py-2">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <BarChart2 className="h-4 w-4 text-primary" />
              <span>Course progress</span>
              <span className="ml-auto">{progress}%</span>
            </div>
            <Progress value={progress} className="my-2 h-2" />
            <p className="text-xs text-muted-foreground">
              {completed} of {total} lessons completed
            </p>
          </div>
        )}
        <nav className="mt-3 flex flex-1 flex-col gap-1" aria-label="App">
          {NAV[user.role].map(({ to, label, icon: Icon }) => {
            const coursesItem = to === "/courses";
            return (
              <div key={to}>
                {coursesItem ? (
                  <Link
                    to="/courses"
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${isCoursesRoute ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    {label}
                  </Link>
                ) : (
                  <Link
                    to={to as "/"}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    activeProps={{ className: "bg-accent text-accent-foreground" }}
                    activeOptions={{ exact: true }}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    {label}
                  </Link>
                )}
              </div>
            );
          })}
          {user.role === "learner" && (
            <Link
              to="/start"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              activeProps={{ className: "bg-accent text-accent-foreground" }}
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden />
              Change starting level
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-3 border-t border-border pt-4">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">
            {user.first_name[0]}
            {user.last_name[0]}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">
              {user.first_name} {user.last_name}
            </p>
            <p className="truncate text-xs capitalize text-muted-foreground">{user.role}</p>
          </div>
          <Button
            size="icon"
            variant="ghost"
            aria-label="Log out"
            onClick={() => {
              logout();
              navigate({ to: "/login", replace: true });
            }}
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border bg-sidebar px-4 py-3 md:hidden">
          <Logo />
          <div className="flex gap-1">
            {NAV[user.role].map(({ to, label, icon: Icon }) => (
              <Button key={to} asChild size="icon" variant="ghost" aria-label={label}>
                <Link to={to as "/"}>
                  <Icon className="h-4 w-4" />
                </Link>
              </Button>
            ))}
            <Button
              size="icon"
              variant="ghost"
              aria-label="Log out"
              onClick={() => {
                logout();
                navigate({ to: "/login", replace: true });
              }}
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </header>
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export function PageTitle({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: typeof BookOpen;
  label: string;
  value: string | number;
  hint?: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="h-4 w-4 text-primary" aria-hidden />
        {label}
      </div>
      <p className="mt-2 text-3xl font-extrabold">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
