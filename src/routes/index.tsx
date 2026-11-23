import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HeartPulse, PlayCircle, Sparkles, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import hero from "@/assets/hero-signing.jpg";
import { audienceImages } from "@/lib/course-images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UGSL — Learn Ugandan Sign Language Online" },
      { name: "description", content: "Learn to sign. Connect beyond words. Structured Ugandan Sign Language courses for families, healthcare, educators and businesses." },
      { property: "og:title", content: "UGSL — Learn Ugandan Sign Language Online" },
      { property: "og:description", content: "Structured, interactive Ugandan Sign Language courses built with the Deaf community." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const Section = ({ id, eyebrow, title, sub, children, className = "" }: { id?: string; eyebrow: string; title: string; sub?: string; children: React.ReactNode; className?: string }) => (
  <section id={id} className={`scroll-mt-20 py-12 sm:py-16 ${className}`}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{title}</h2>
        {sub && <p className="mt-4 text-lg text-muted-foreground">{sub}</p>}
      </div>
      {children}
    </div>
  </section>
);

function Landing() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main id="main">
        <section className="relative isolate overflow-hidden bg-secondary">
          <img src={hero} alt="A woman signing with a child at home" className="absolute inset-0 -z-20 h-full w-full object-cover object-top" />
          <div className="absolute inset-0 -z-10 bg-background/85" />
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
            <p className="flex items-center gap-2 text-sm font-semibold text-primary"><Sparkles className="h-4 w-4" /> Built with Uganda's Deaf community</p>
            <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">Ugandan Sign Language</h1>
            <p className="mt-4 text-2xl font-semibold text-primary">Learn to sign. Connect beyond words.</p>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">Build everyday connections at home, at the clinic and at work. Find your starting point and learn at your own pace.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="emphasis" className="h-12 px-6"><Link to="/start">Start learning free <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-6"><Link to="/courses"><PlayCircle /> Browse courses</Link></Button>
            </div>
          </div>
        </section>

        <Section eyebrow="Why it matters" title="Over a million Ugandans are Deaf or hard of hearing" sub="Most hearing people around them can't sign. Every new signer opens a door — at home, at the clinic and at work.">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              [Users, "Belonging", "Deaf children thrive when their family signs. Language at home builds confidence and connection."],
              [HeartPulse, "Safety & dignity", "Clear communication in clinics and public services prevents mistakes and protects privacy."],
              [TrendingUp, "Opportunity", "Inclusive businesses unlock talent and serve every customer."],
            ].map(([Icon, t, d]) => { const I = Icon as typeof Users; return (
              <div key={t as string} className="border-t border-border py-6">
                <I className="h-8 w-8 text-primary" /><h3 className="mt-4 text-lg font-bold">{t as string}</h3><p className="mt-2 text-muted-foreground">{d as string}</p>
              </div>); })}
          </div>
        </Section>

        <Section id="how" eyebrow="How it works" title="From your first sign to real conversations">
          <ol className="grid gap-6 md:grid-cols-4">
            {[["Tell us your goal", "A two-minute questionnaire tailors your path."], ["Watch & learn", "Short lessons with clear demos, captions and slow motion."], ["Practise", "Quizzes, matching and vocabulary review lock it in."], ["Use it for real", "Scenario practice prepares you for real conversations."]].map(([t, d], i) => (
              <li key={t} className="relative border-t border-border py-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-secondary font-bold text-primary">{i + 1}</span>
                <h3 className="mt-4 font-bold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </li>))}
          </ol>
        </Section>

        <Section id="paths" eyebrow="Who it's for" title="Built for every part of Ugandan life" sub="Wherever you meet Deaf people — at home, at the clinic or at the counter — UGSL prepares you to connect.">
          <div className="grid gap-6 sm:grid-cols-3">
            {([["family", "Families", "Talk, play and share feelings with your Deaf child.", "rounded-3xl"], ["healthcare", "Healthcare", "Take histories, explain treatment and comfort patients.", "rounded-full"], ["business", "Businesses", "Serve Deaf customers at banks, shops and kiosks.", "rounded-full"]] as const).map(([k, t, d, shape]) => (
              <Link key={k} to="/courses" className="group flex flex-col items-center text-center">
                <div className={`relative aspect-square w-full overflow-hidden ${shape} shadow-elevated ring-4 ring-secondary`}>
                  <img src={audienceImages[k]} alt={`${t} learning Ugandan Sign Language`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <span className="-mt-4 relative rounded-full bg-primary px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-primary-foreground shadow-soft">{t}</span>
                <p className="mt-3 max-w-[16rem] text-sm text-muted-foreground">{d}</p>
              </Link>
            ))}
          </div>
        </Section>

        <Section id="pricing" eyebrow="Pricing" title="Start free. Grow when you're ready.">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {[["Free", "UGX 0", "Foundations taster, 50 signs, daily practice", false], ["Learner Plus", "UGX 25,000/mo", "All courses, scenarios, certificates", true], ["Institutions", "Custom", "Team dashboards, cohort tracking, onboarding", false]].map(([n, p, d, hi]) => (
              <div key={n as string} className={`rounded-lg border p-6 ${hi ? "border-primary bg-secondary text-secondary-foreground" : "border-border bg-card"}`}>
                <h3 className="font-bold">{n as string}</h3><p className="mt-3 text-3xl font-extrabold">{p as string}</p>
                <p className={`mt-3 text-sm ${hi ? "opacity-90" : "text-muted-foreground"}`}>{d as string}</p>
                <Button asChild className="mt-6 w-full" variant={hi ? "secondary" : "outline"}><Link to="/start">{n === "Institutions" ? "Talk to us" : "Get started"}</Link></Button>
              </div>))}
          </div>
        </Section>

        <Section id="faq" eyebrow="FAQ" title="Questions, answered" className="bg-card">
          <Accordion type="single" collapsible className="mx-auto max-w-3xl">
            {[["Is UGSL different from American or British Sign Language?", "Yes. Ugandan Sign Language is a distinct language, officially recognised in Uganda's Constitution, with its own vocabulary and grammar."], ["Do I need any experience?", "No. Foundations starts from zero and builds step by step."], ["Who creates the lessons?", "Deaf instructors and certified UGSL teachers create and review every lesson."], ["Can my organisation train a team?", "Yes. Institution plans include cohort management and progress reports."], ["Is it accessible?", "All lessons include captions, transcripts, keyboard navigation and high-contrast visuals."]].map(([q = "", a]) => (
              <AccordionItem key={q} value={q}><AccordionTrigger className="text-left text-base font-semibold">{q}</AccordionTrigger><AccordionContent className="text-muted-foreground">{a}</AccordionContent></AccordionItem>))}
          </Accordion>
        </Section>

      </main>
      <SiteFooter />
    </div>
  );
}
