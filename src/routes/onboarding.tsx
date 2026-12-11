import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Baby, Briefcase, Building2, GraduationCap, HeartPulse, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Logo } from "@/components/site/logo";
import { authApi } from "@/lib/api/services";
import type { OnboardingPayload } from "@/lib/api/types";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Personalise your learning — UGSL" },
      { name: "description", content: "Tell us why you're learning Ugandan Sign Language." },
      { property: "og:title", content: "Personalise your learning — UGSL" },
      { property: "og:description", content: "Tell us why you're learning Ugandan Sign Language." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Onboarding,
});

const reasons = [
  ["family", "My family", Baby],
  ["healthcare", "Healthcare work", HeartPulse],
  ["education", "Teaching", GraduationCap],
  ["customer_service", "Customer service", Briefcase],
  ["government", "Public service", Building2],
  ["personal", "Personal interest", User],
] as const;
const levels = [
  ["none", "Complete beginner", "I don't know any signs yet"],
  ["beginner", "A little", "I know a few signs or the alphabet"],
  ["intermediate", "Conversational basics", "I can hold simple exchanges"],
  ["advanced", "Confident", "I want to build fluency"],
] as const;
const goals = [
  "Talk with my child",
  "Communicate with patients",
  "Teach Deaf learners",
  "Serve Deaf customers",
  "Make Deaf friends",
  "Become an interpreter",
];
const minutes = [10, 20, 30, 60];

function Choice({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-2xl border-2 p-4 text-left transition",
        active ? "border-primary bg-secondary" : "border-border bg-card hover:border-primary/40",
      )}
    >
      {children}
    </button>
  );
}

function Onboarding() {
  const { user, ready, setUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Partial<OnboardingPayload>>({ goals: [] });
  useEffect(() => {
    if (ready && !user) navigate({ to: "/login" });
  }, [ready, user, navigate]);
  const canNext = [
    !!data.reason,
    !!data.experience_level,
    (data.goals?.length ?? 0) > 0,
    !!data.weekly_minutes,
  ][step];
  const finish = async () => {
    const u = await authApi.onboarding(data as OnboardingPayload);
    setUser(u);
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="min-h-screen bg-hero">
      <div className="mx-auto max-w-2xl px-4 py-10">
        <Logo />
        <Progress
          value={((step + 1) / 4) * 100}
          className="mt-8 h-2"
          aria-label={`Step ${step + 1} of 4`}
        />
        <main
          id="main"
          className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-elevated sm:p-10"
        >
          <p className="text-sm font-semibold text-primary">Step {step + 1} of 4</p>
          {step === 0 && (
            <>
              <h1 className="mt-2 text-2xl font-extrabold">Why are you learning UGSL?</h1>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {reasons.map(([v, l, I]) => (
                  <Choice
                    key={v}
                    active={data.reason === v}
                    onClick={() => setData({ ...data, reason: v })}
                  >
                    <I className="mb-2 h-6 w-6 text-primary" />
                    <span className="font-semibold">{l}</span>
                  </Choice>
                ))}
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <h1 className="mt-2 text-2xl font-extrabold">How much do you already know?</h1>
              <div className="mt-6 grid gap-3">
                {levels.map(([v, l, d]) => (
                  <Choice
                    key={v}
                    active={data.experience_level === v}
                    onClick={() => setData({ ...data, experience_level: v })}
                  >
                    <span className="font-semibold">{l}</span>
                    <p className="text-sm text-muted-foreground">{d}</p>
                  </Choice>
                ))}
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <h1 className="mt-2 text-2xl font-extrabold">What are your goals?</h1>
              <p className="text-muted-foreground">Choose all that apply.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {goals.map((g) => {
                  const on = data.goals!.includes(g);
                  return (
                    <Choice
                      key={g}
                      active={on}
                      onClick={() =>
                        setData({
                          ...data,
                          goals: on ? data.goals!.filter((x) => x !== g) : [...data.goals!, g],
                        })
                      }
                    >
                      <span className="font-semibold">{g}</span>
                    </Choice>
                  );
                })}
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <h1 className="mt-2 text-2xl font-extrabold">How much time per day?</h1>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {minutes.map((m) => (
                  <Choice
                    key={m}
                    active={data.weekly_minutes === m}
                    onClick={() => setData({ ...data, weekly_minutes: m })}
                  >
                    <span className="text-2xl font-extrabold">{m}</span>
                    <p className="text-sm text-muted-foreground">min / day</p>
                  </Choice>
                ))}
              </div>
            </>
          )}
          <div className="mt-8 flex justify-between">
            <Button variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
              Back
            </Button>
            {step < 3 ? (
              <Button disabled={!canNext} onClick={() => setStep(step + 1)}>
                Continue
              </Button>
            ) : (
              <Button disabled={!canNext} onClick={finish}>
                Build my learning plan
              </Button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
