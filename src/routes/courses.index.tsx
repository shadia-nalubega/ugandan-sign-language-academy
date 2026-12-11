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
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/courses/")({
  head: () => ({ meta: [{ title: "Course catalogue — UGSL" }, { name: "description", content: "Browse Ugandan Sign Language courses for beginners, families, healthcare and businesses." }, { property: "og:title", content: "Course catalogue — UGSL" }, { property: "og:description", content: "Browse Ugandan Sign Language courses for beginners, families, healthcare and businesses." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Catalogue,
});

const cats = ["all", "foundations", "family", "healthcare", "education", "business", "public_service"];
const levels = ["all", "beginner", "intermediate", "advanced"] as const;

function Catalogue() {
  const { user } = useAuth();
  const { data, isLoading, isError, error } = useQuery({ queryKey: ["courses"], queryFn: coursesApi.list });
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [level, setLevel] = useState<(typeof levels)[number]>("all");
  const list = (data ?? []).filter((course) =>
    course.is_published
    && (cat === "all" || course.category === cat)
    && (level === "all" || course.level === level)
    && (course.title + course.subtitle + course.description).toLowerCase().includes(q.toLowerCase()),
  );
  const content = (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h1 className="text-4xl font-extrabold">Course catalogue</h1>
        <p className="mt-2 text-lg text-muted-foreground">Explore learning levels, modules and lessons before you join.</p>
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by learning level">
            {levels.map((item) => <Button key={item} aria-pressed={level === item} onClick={() => setLevel(item)} variant={level === item ? "default" : "secondary"} className="capitalize">{item}</Button>)}
          </div>
          <div className="relative md:w-72"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input aria-label="Search courses" placeholder="Search courses" value={q} onChange={(e) => setQ(e.target.value)} className="h-11 pl-9" /></div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          {cats.map((item) => <Button key={item} aria-pressed={cat === item} onClick={() => setCat(item)} variant={cat === item ? "outline" : "ghost"} size="sm" className="capitalize">{item.replace("_", " ")}</Button>)}
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading ? [1, 2, 3].map((i) => <Skeleton key={i} className="h-80 rounded-2xl" />) : list.map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
        {isError && <p role="alert" className="mt-8 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">Could not load the course catalogue: {error instanceof Error ? error.message : "Please try again."}</p>}
        {!isLoading && !isError && list.length === 0 && <p className="mt-10 text-center text-muted-foreground">No courses match your search.</p>}
      </div>
  );
  return user?.role === "learner"
    ? <AppShell roles={["learner"]}>{content}</AppShell>
    : <div className="min-h-screen"><SiteHeader /><main id="main">{content}</main><SiteFooter /></div>;
}
