import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageTitle } from "@/components/app/app-shell";

export const Route = createFileRoute("/instructor")({
  head: () => ({
    meta: [
      { title: "Instructor — UGSL" },
      { name: "description", content: "UGSL instructor area." },
      { property: "og:title", content: "Instructor — UGSL" },
      { property: "og:description", content: "UGSL instructor area." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <AppShell roles={["instructor"]}>
      <PageTitle title="Instructor" subtitle="This section is coming next." />
    </AppShell>
  ),
});
