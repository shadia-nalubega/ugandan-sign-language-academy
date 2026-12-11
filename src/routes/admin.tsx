import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageTitle } from "@/components/app/app-shell";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — UGSL" },
      { name: "description", content: "UGSL admin area." },
      { property: "og:title", content: "Admin — UGSL" },
      { property: "og:description", content: "UGSL admin area." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <AppShell roles={["admin"]}>
      <PageTitle title="Admin" subtitle="This section is coming next." />
    </AppShell>
  ),
});
