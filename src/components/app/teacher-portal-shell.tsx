import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import {
  Bell,
  BookOpen,
  CircleHelp,
  ClipboardList,
  GraduationCap,
  Images,
  LayoutDashboard,
  LibraryBig,
  Loader2,
  MessageSquare,
  Settings,
  WandSparkles,
} from "lucide-react";
import { useAuth, homeFor } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";

type TeacherNavKey = "dashboard" | "modules" | "lessons";

const primaryNavigation = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/instructor", key: "dashboard" },
  { label: "My Modules", icon: LibraryBig, to: "/instructor/modules", key: "modules" },
  { label: "My Lessons", icon: BookOpen, to: "/instructor/lessons", key: "lessons" },
] as const;

const previewNavigation = [
  { label: "Content Review", icon: MessageSquare },
  { label: "Media Library", icon: Images },
  { label: "AI Assistant", icon: WandSparkles },
] as const;

export function TeacherPortalShell({
  children,
  active,
  pageTitle,
}: {
  children: ReactNode;
  active: TeacherNavKey;
  pageTitle: string;
}) {
  const { user, ready } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (ready && !user) navigate({ to: "/login" });
    else if (ready && user && user.role !== "instructor") navigate({ to: homeFor(user) });
  }, [ready, user, navigate]);

  if (!ready || !user || user.role !== "instructor") {
    return <div className="grid min-h-screen place-items-center"><Loader2 className="h-6 w-6 animate-spin text-primary" aria-label="Loading teacher portal" /></div>;
  }

  const initials = `${user.first_name.charAt(0)}${user.last_name.charAt(0)}`.toUpperCase() || "T";
  const disabledLink = (label: string, Icon: typeof MessageSquare) => (
    <span key={label} aria-disabled="true" title="Not available in the demo preview" className="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground/70">
      <Icon className="h-4 w-4" aria-hidden />{label}<span className="ml-auto text-[10px] uppercase tracking-wide">Soon</span>
    </span>
  );

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-sidebar p-4 md:flex">
        <div className="border-b border-border px-2 pb-4">
          <Logo />
          <span className="ml-12 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Teacher portal · Demo</span>
        </div>
        <nav className="mt-4 flex flex-1 flex-col gap-1" aria-label="Teacher portal">
          {primaryNavigation.map(({ label, icon: Icon, to, key }) => (
            <Link
              key={key}
              to={to}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${active === key ? "bg-secondary text-primary" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"}`}
            >
              <Icon className="h-4 w-4" aria-hidden />{label}
            </Link>
          ))}
          {previewNavigation.map(({ label, icon: Icon }) => disabledLink(label, Icon))}
          <div className="mt-auto border-t border-border pt-3">
            {disabledLink("Settings", Settings)}
            {disabledLink("Help & Support", CircleHelp)}
          </div>
        </nav>
        <Link to="/profile" className="mt-3 flex items-center gap-3 border-t border-border pt-4 hover:text-primary" aria-label="Open teacher profile">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">{initials}</span>
          <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">{user.first_name} {user.last_name}</span><span className="block truncate text-xs text-muted-foreground">Teacher · Demo account</span></span>
          <GraduationCap className="h-4 w-4 text-muted-foreground" aria-hidden />
        </Link>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border bg-card px-4 sm:px-6">
          <div className="flex items-center gap-2 text-sm"><span className="text-muted-foreground">Home</span><span className="text-muted-foreground">/</span><span className="font-semibold">{pageTitle}</span></div>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary sm:inline">DEMO PREVIEW</span>
            <Button size="icon" variant="ghost" aria-label="Notifications (not available in demo)" disabled><Bell className="h-4 w-4" /></Button>
            <Button asChild size="icon" variant="ghost" aria-label="Open profile">
              <Link to="/profile"><span className="grid h-7 w-7 place-items-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">{initials}</span></Link>
            </Button>
          </div>
        </header>
        <nav className="flex gap-1 overflow-x-auto border-b border-border bg-card px-3 py-2 md:hidden" aria-label="Teacher portal">
          {primaryNavigation.map(({ label, icon: Icon, to, key }) => (
            <Button key={key} asChild size="sm" variant={active === key ? "secondary" : "ghost"}>
              <Link to={to}><Icon className="h-4 w-4" />{label}</Link>
            </Button>
          ))}
          <Button size="sm" variant="ghost" disabled aria-label="Other teacher tools coming soon"><ClipboardList className="h-4 w-4" />More soon</Button>
        </nav>
        <main id="main" className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
