import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CalendarDays, LogOut, Mail, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AppShell, PageTitle } from "@/components/app/app-shell";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/site/field";
import { useAuth } from "@/lib/auth";

const profileSchema = z.object({
  first_name: z.string().trim().min(1, "Enter your first name").max(60),
  last_name: z.string().trim().min(1, "Enter your last name").max(60),
  email: z.string().trim().email("Enter a valid email").max(255),
});

const passwordSchema = z.object({
  current_password: z.string().min(1, "Enter your current password"),
  new_password: z.string().min(8, "At least 8 characters").regex(/[0-9]/, "Include a number"),
  confirm_password: z.string(),
}).refine((data) => data.new_password === data.confirm_password, {
  path: ["confirm_password"],
  message: "Passwords don't match",
});

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — UGSL" },
      { name: "description", content: "View and manage your UGSL account profile." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const [profileSaved, setProfileSaved] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    formState: { errors: profileErrors, isSubmitting: isSavingProfile },
  } = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      first_name: user?.first_name ?? "",
      last_name: user?.last_name ?? "",
      email: user?.email ?? "",
    },
  });
  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPassword,
    formState: { errors: passwordErrors, isSubmitting: isCheckingPassword },
  } = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
  });

  if (!user) return null;

  const fullName = `${user.first_name} ${user.last_name}`.trim() || "UGSL learner";
  const initials = `${user.first_name.charAt(0)}${user.last_name.charAt(0)}`.toUpperCase() || "U";
  const joinedDate = new Date(user.date_joined);
  const joinedLabel = Number.isNaN(joinedDate.getTime())
    ? "Not available"
    : new Intl.DateTimeFormat(undefined, { dateStyle: "long" }).format(joinedDate);

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl">
        <PageTitle title="Your profile" subtitle="Update your account details and password." />
        <p role="status" className="mb-6 rounded-xl border border-border bg-secondary/50 p-4 text-sm text-muted-foreground">
          Profile and password forms are in preview mode. Profile edits update this session only; they are not sent to your Django account until its update endpoints are available.
        </p>

        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
          <div className="border-b border-border px-6 py-5 sm:px-8">
            <h2 className="text-lg font-bold">Edit your profile</h2>
            <p className="mt-1 text-sm text-muted-foreground">These details come from your registration.</p>
          </div>
          <div className="grid md:grid-cols-[1fr_0.8fr]">
            <form
              className="space-y-5 p-6 sm:p-8"
              onSubmit={handleProfileSubmit((data) => {
                setUser({ ...user, ...data });
                setProfileSaved(true);
              })}
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="first_name" label="First name" autoComplete="given-name" reg={registerProfile("first_name")} error={profileErrors.first_name} />
                <Field id="last_name" label="Last name" autoComplete="family-name" reg={registerProfile("last_name")} error={profileErrors.last_name} />
              </div>
              <Field id="email" label="Email address" type="email" autoComplete="email" reg={registerProfile("email")} error={profileErrors.email} />
              <Button type="submit" disabled={isSavingProfile}>
                {isSavingProfile ? "Saving…" : "Save profile preview"}
              </Button>
              {profileSaved && (
                <p role="status" className="text-sm font-medium text-success">
                  Preview updated for this session. It has not been saved to your Django account.
                </p>
              )}
            </form>

            <aside className="flex flex-col items-center justify-center border-t border-border bg-secondary/30 p-6 text-center md:border-l md:border-t-0">
              <p className="mb-4 text-sm font-medium text-muted-foreground">Profile preview</p>
              <div className="grid h-24 w-24 place-items-center rounded-full bg-primary text-3xl font-extrabold text-primary-foreground ring-4 ring-background">
                {initials}
              </div>
              <p className="mt-4 font-bold">{fullName}</p>
              <p className="mt-1 break-all text-sm text-muted-foreground">{user.email}</p>
              <p className="mt-3 rounded-full bg-background px-3 py-1 text-xs capitalize text-muted-foreground">{user.role}</p>
            </aside>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
          <div className="mb-5">
            <h2 className="text-lg font-bold">Change password</h2>
            <p className="mt-1 text-sm text-muted-foreground">Choose a new password you haven’t used before.</p>
          </div>
          <form
            className="max-w-xl space-y-4"
            onSubmit={handlePasswordSubmit(() => {
              resetPassword();
              setPasswordMessage("The form is valid, but no password was changed. A Django password-change endpoint is needed to apply it.");
            })}
            noValidate
          >
            <Field id="current_password" label="Current password" type="password" autoComplete="current-password" reg={registerPassword("current_password")} error={passwordErrors.current_password} toggle />
            <Field id="new_password" label="New password" type="password" autoComplete="new-password" reg={registerPassword("new_password")} error={passwordErrors.new_password} toggle />
            <Field id="confirm_password" label="Confirm new password" type="password" autoComplete="new-password" reg={registerPassword("confirm_password")} error={passwordErrors.confirm_password} toggle />
            <Button type="submit" variant="outline" disabled={isCheckingPassword}>
              {isCheckingPassword ? "Checking…" : "Preview password change"}
            </Button>
            {passwordMessage && <p role="status" className="text-sm text-muted-foreground">{passwordMessage}</p>}
          </form>
        </section>

        <section className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
          <h2 className="mb-4 text-lg font-bold">Account information</h2>
          <dl className="grid gap-4 sm:grid-cols-2">
            <AccountDetail icon={Mail} label="Email address" value={user.email} />
            <AccountDetail icon={ShieldCheck} label="Account type" value={user.role} capitalize />
            <AccountDetail icon={CalendarDays} label="Member since" value={joinedLabel} />
          </dl>
        </section>

        <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">Ready to leave your account?</p>
          <Button
            variant="destructive"
            onClick={() => {
              logout();
              navigate({ to: "/login", replace: true });
            }}
          >
            <LogOut aria-hidden />
            Log out
          </Button>
        </div>
      </div>
    </AppShell>
  );
}

function AccountDetail({
  icon: Icon,
  label,
  value,
  capitalize = false,
}: {
  icon: typeof Mail;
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
