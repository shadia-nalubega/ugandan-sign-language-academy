import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Search } from "lucide-react";
import { CourseCard } from "@/components/app/course-card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { coursesApi } from "@/lib/api/services";
import { Button } from "@/components/ui/button";
import { AppShell } from "@/components/app/app-shell";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: "Course catalogue — UGSL" },
      {
        name: "description",
        content:
          "Browse Ugandan Sign Language courses for beginners, families, healthcare and businesses.",
      },
      { property: "og:title", content: "Course catalogue — UGSL" },
      {
        property: "og:description",
        content:
          "Browse Ugandan Sign Language courses for beginners, families, healthcare and businesses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Catalogue,
});

const cats = ["all", "foundations", "family", "healthcare", "business"];

function Catalogue() {
  const { data, isLoading } = useQuery({ queryKey: ["courses"], queryFn: coursesApi.list });
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const list = (data ?? []).filter(
    (c) =>
      c.category !== "education" &&
      (cat === "all" || c.category === cat) &&
      (c.title + c.subtitle).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <AppShell roles={["learner"]}>
      <main id="main" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h1 className="text-4xl font-extrabold">Course catalogue</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Structured courses taught by Deaf instructors and certified UGSL teachers.
        </p>
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {cats.map((c) => (
              <Button
                key={c}
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                variant={cat === c ? "default" : "secondary"}
                className="capitalize"
              >
                {c}
              </Button>
            ))}
          </div>
          <div className="relative md:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              aria-label="Search courses"
              placeholder="Search courses"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="h-11 pl-9"
            />
          </div>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? [1, 2, 3].map((i) => <Skeleton key={i} className="h-80 rounded-2xl" />)
            : list.map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
        {!isLoading && list.length === 0 && (
          <p className="mt-10 text-center text-muted-foreground">No courses match your search.</p>
        )}
      </main>
    </AppShell>
  );
}
