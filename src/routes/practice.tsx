import { createFileRoute } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import { AppShell } from "@/components/app/app-shell";
import { PracticeActivities } from "@/components/app/practice-activities";
import { SignAlong } from "@/components/app/sign-along";

export const Route = createFileRoute("/practice")({
  head: () => ({
    meta: [
      { title: "Practice room — UGSL" },
      {
        name: "description",
        content: "Watch a sign, copy it on camera and get instant feedback on your hand movements.",
      },
      { property: "og:title", content: "Practice room — UGSL" },
      {
        property: "og:description",
        content: "Sign along with video demonstrations and get feedback.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <AppShell roles={["learner"]}>
      <main id="main" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <p className="text-sm font-semibold text-primary">Watch, copy, get feedback</p>
        <h1 className="mb-6 mt-2 text-3xl font-extrabold">Practice room</h1>
        <ClientOnly fallback={<p className="text-muted-foreground">Loading practice…</p>}>
          <SignAlong />
        </ClientOnly>
        <h2 className="mb-4 mt-14 text-xl font-bold">More practice</h2>
        <PracticeActivities />
      </main>
    </AppShell>
  ),
});
