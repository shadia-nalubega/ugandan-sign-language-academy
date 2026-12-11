import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CalendarDays, LogOut, Mail, ShieldCheck, UserRound } from "lucide-react";
import { AppShell, PageTitle } from "@/components/app/app-shell";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — UGSL" },
      { name: "description", content: "View your UGSL account profile." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const fullName = `${user.first_name} ${user.last_name}`.trim() || "UGSL learner";
  const initials = `${user.first_name.charAt(0)}${user.last_name.charAt(0)}`.toUpperCase() || "U";
  const joinedDate = new Date(user.date_joined);
  const joinedLabel = Number.isNaN(joinedDate.getTime())
    ? "Not available"
    : new Intl.DateTimeFormat(undefined, { dateStyle: "long" }).format(joinedDate);

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl">
        <PageTitle title="Your profile" subtitle="Your account information and settings." />
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
          <div className="flex flex-col items-center gap-4 border-b border-border bg-secondary/40 px-6 py-8 text-center sm:flex-row sm:text-left">
            <div className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-primary text-2xl font-extrabold text-primary-foreground ring-4 ring-background">
              {initials}
            </div>
            <div>
              <p className="text-xl font-bold">{fullName}</p>
              <p className="mt-1 text-sm capitalize text-muted-foreground">{user.role}</p>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <h2 className="mb-5 text-lg font-bold">Profile details</h2>
            <dl className="grid gap-4 sm:grid-cols-2">
              <ProfileDetail icon={UserRound} label="Full name" value={fullName} />
              <ProfileDetail icon={Mail} label="Email address" value={user.email} />
              <ProfileDetail icon={ShieldCheck} label="Account type" value={user.role} capitalize />
              <ProfileDetail icon={CalendarDays} label="Member since" value={joinedLabel} />
            </dl>
          </div>

          <div className="border-t border-border bg-muted/30 p-6 sm:px-8">
            <p className="mb-4 text-sm text-muted-foreground">Ready to leave your account?</p>
            <Button
              variant="destructive"
              className="w-full sm:w-auto"
              onClick={() => {
                logout();
                navigate({ to: "/login", replace: true });
              }}
            >
              <LogOut aria-hidden />
              Log out
            </Button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}

function ProfileDetail({
  icon: Icon,
  label,
  value,
  capitalize = false,
}: {
  icon: typeof UserRound;
  label: string;
  value: string;
  capitalize?: boolean;
}) {
  return (
    <div className="rounded-xl border border-border p-4">
      <dt className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="h-4 w-4 text-primary" aria-hidden />
        {label}
      </dt>
      <dd className={`mt-2 break-words font-semibold ${capitalize ? "capitalize" : ""}`}>{value}</dd>
    </div>
  );
}
