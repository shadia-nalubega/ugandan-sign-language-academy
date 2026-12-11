import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app/app-shell";

export const Route = createFileRoute("/dictionary")({
  head: () => ({
    meta: [
      { title: "Dictionary — UGSL" },
      {
        name: "description",
        content: "Search common Ugandan Sign Language signs and their descriptions.",
      },
    ],
  }),
  component: Dictionary,
});

function Dictionary() {
  return <AppShell roles={["learner"]}></AppShell>;
}
