import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageTitle } from "@/components/app/app-shell";

export const Route = createFileRoute("/practice")({
  head: () => ({ meta: [{ title: "Practice — UGSL" }, { name: "description", content: "UGSL practice area." }, { property: "og:title", content: "Practice — UGSL" }, { property: "og:description", content: "UGSL practice area." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <AppShell roles={["learner"]}><PageTitle title="Practice" subtitle="This section is coming next." /></AppShell>,
});
