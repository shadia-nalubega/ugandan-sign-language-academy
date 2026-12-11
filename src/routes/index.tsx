import { createFileRoute, Link } from "@tanstack/react-router";
import { PlayCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site/site-header";
import hero from "@/assets/hero-signing.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UGSL — Learn Ugandan Sign Language Online" },
      {
        name: "description",
        content:
          "Learn to sign. Connect beyond words. Structured Ugandan Sign Language courses built with Uganda's Deaf community.",
      },
      { property: "og:title", content: "UGSL — Learn Ugandan Sign Language Online" },
      {
        property: "og:description",
        content:
          "Structured, interactive Ugandan Sign Language courses built with the Deaf community.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="flex min-h-screen flex-col lg:h-screen lg:overflow-hidden">
      <SiteHeader />
      <main id="main" className="flex-1 bg-hero lg:min-h-0">
        <div className="mx-auto grid h-full max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-6">
          <div>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-6xl">
              Learn to Sign.
              <br />
              <span className="text-primary">Connect Beyond Words.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Go from zero to everyday conversations in Ugandan Sign Language with structured paths,
              clear video demonstrations, captions and real-life practice.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-6 text-base">
                <Link to="/start">
                  <PlayCircle className="mr-1 h-4 w-4" />
                  Start learning free
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
                <Link to="/courses">
                  <PlayCircle className="mr-1 h-4 w-4" /> Browse courses
                </Link>
              </Button>
            </div>
            <dl className="mt-8 flex flex-wrap gap-8">
              {[
                ["11k+", "learners"],
                ["1,200+", "signs"],
                ["4.9", "average rating"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-2xl font-extrabold">{v}</dd>
                  <p className="text-sm text-muted-foreground">{l}</p>
                </div>
              ))}
            </dl>
          </div>
          <div className="h-full min-h-0 lg:py-2">
            <img
              src={hero}
              alt="A woman signing with a Deaf child at home"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover object-top shadow-elevated lg:aspect-auto lg:h-full"
              width={1200}
              height={1408}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
