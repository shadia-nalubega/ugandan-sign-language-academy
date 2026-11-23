import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/site-header";
import { PracticeActivities } from "@/components/app/practice-activities";

export const Route = createFileRoute("/practice")({
  head: () => ({ meta: [{ title: "Practice — UGSL" }, { name: "description", content: "UGSL practice area." }, { property: "og:title", content: "Practice — UGSL" }, { property: "og:description", content: "UGSL practice area." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <><SiteHeader /><main id="main" className="mx-auto max-w-4xl px-4 py-10 sm:px-6"><p className="text-sm font-semibold text-primary">A little practice, every day</p><h1 className="mb-8 mt-2 text-3xl font-extrabold">Practice room</h1><PracticeActivities /></main></>,
});
