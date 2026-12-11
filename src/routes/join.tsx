import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, GraduationCap, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title: "Choose your UGSL account — UGSL" },
      { name: "description", content: "Choose whether to join UGSL as a learner or teacher." },
    ],
  }),
  component: Join,
});

const benefits = {
  learner: [
    "Explore structured learning levels",
    "Watch sign language lessons",
    "Practise and track your progress",
  ],
  teacher: [
    "Create learning modules",
    "Prepare engaging UGSL lessons",
    "Build quizzes and learning activities",
  ],
};

function Join() {
  return (
    <div className="min-h-screen bg-hero">
      <header className="border-b border-border/60 bg-background/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Logo />
          <div className="flex items-center gap-4 text-sm">
            <Link to="/" className="hidden items-center gap-2 text-muted-foreground hover:text-foreground sm:flex">
              <ArrowLeft className="h-4 w-4" aria-hidden />Back to home
            </Link>
            <span className="hidden text-muted-foreground sm:inline">Already have an account?</span>
            <Link to="/login" className="font-semibold text-primary">Log in</Link>
          </div>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wide text-primary">Join the UGSL community</p>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">How would you like to join UGSL?</h1>
          <p className="mt-4 text-muted-foreground">
            Choose how you want to experience Ugandan Sign Language. Whether you’re here to learn or teach, there’s a place for you.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          <AccountCard
            title="I’m a Learner"
            description="Discover Ugandan Sign Language, learn new signs, practise your skills and progress at your own pace."
            icon={UsersRound}
            benefits={benefits.learner}
            action="Continue as Learner"
            to="/signup"
            primary
          />
          <AccountCard
            title="I’m a Teacher"
            description="Share your knowledge, create engaging UGSL lessons and help more people learn sign language."
            icon={GraduationCap}
            benefits={benefits.teacher}
            action="Continue as Teacher"
            to="/login"
          />
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-muted-foreground">
          Teacher applications aren’t connected yet. To preview the teacher portal, continue to log in and choose the Teacher demo account.
        </p>
        <div className="mt-6 text-center sm:hidden">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowLeft className="h-4 w-4" aria-hidden />Back to home
          </Link>
        </div>
      </main>
    </div>
  );
}

function AccountCard({
  title,
  description,
  icon: Icon,
  benefits: items,
  action,
  to,
  primary = false,
}: {
  title: string;
  description: string;
  icon: typeof UsersRound;
  benefits: string[];
  action: string;
  to: "/signup" | "/login";
  primary?: boolean;
}) {
  return (
    <article className={`flex flex-col rounded-2xl border-2 p-6 shadow-soft sm:p-7 ${primary ? "border-primary bg-secondary/40" : "border-border bg-card"}`}>
      <div className="flex items-start justify-between">
        <Icon className={`h-8 w-8 ${primary ? "text-primary" : "text-muted-foreground"}`} aria-hidden />
        {primary && <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="h-4 w-4" aria-hidden /></span>}
      </div>
      <h2 className="mt-5 text-xl font-bold">{title}</h2>
      <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{description}</p>
      <ul className="my-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />{item}
          </li>
        ))}
      </ul>
      <Button asChild variant={primary ? "emphasis" : "outline"} className="mt-auto w-full">
        <Link to={to}>{action}</Link>
      </Button>
    </article>
  );
}
