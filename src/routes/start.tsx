import { createFileRoute, Link } from "@tanstack/react-router";
import { PlayCircle } from "lucide-react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Button } from "@/components/ui/button";
import { startingCourse } from "@/lib/learning";
import beginner from "@/assets/level-beginner.jpg";
import intermediate from "@/assets/level-intermediate.jpg";
import advanced from "@/assets/level-advanced.jpg";

export const Route = createFileRoute("/start")({
  head: () => ({
    meta: [
      { title: "Choose your starting level — UGSL" },
      {
        name: "description",
        content: "Choose beginner, intermediate or advanced Ugandan Sign Language learning.",
      },
      { property: "og:title", content: "Choose your starting level — UGSL" },
      { property: "og:description", content: "Find your starting point in Ugandan Sign Language." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Start,
});

const levels = [
  {
    level: "beginner",
    image: beginner,
    title: "Build your foundation",
    description: "Your first signs, greetings and everyday connections.",
    tags: "Everyday signs · Greetings · Introductions",
  },
  {
    level: "intermediate",
    image: intermediate,
    title: "Start communicating naturally",
    description: "Connect signs together and practise real-life situations.",
    tags: "Vocabulary · Conversations · Everyday situations",
  },
  {
    level: "advanced",
    image: advanced,
    title: "Communicate with confidence",
    description: "Build fluency with storytelling and expressive conversations.",
    tags: "Storytelling · Natural flow · Expressions",
  },
] as const;

function Start() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-bold uppercase text-primary">Choose your path</p>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Where would you like to start?
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            There is no wrong place to begin. Pick the level that matches your experience.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {levels.map((item) => (
            <article
              key={item.level}
              className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-soft"
            >
              <div className="h-64 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.level} course instructor`}
                  className="h-full w-full object-cover object-[center_15%]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-bold capitalize">{item.level}</h2>
                <p className="mt-2 font-semibold">{item.title}</p>
                <p className="mt-3 text-sm text-muted-foreground">{item.description}</p>
                <p className="my-5 text-xs leading-relaxed text-primary">{item.tags}</p>
                <Button asChild variant="emphasis" className="mt-auto w-full">
                  <Link to="/courses/$slug" params={{ slug: startingCourse[item.level] }}>
                    <PlayCircle />
                    Start {item.level}
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
