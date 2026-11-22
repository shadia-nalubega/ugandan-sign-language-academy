import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Baby, Briefcase, Captions, CheckCircle2, GraduationCap, HeartPulse, MessagesSquare, PlayCircle, Repeat, Sparkles, Star, Target, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { learningPaths } from "@/lib/api/mock-data";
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
  <section id={id} className={`scroll-mt-20 py-20 sm:py-24 ${className}`}>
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
        {/* Hero */}
        <section className="relative overflow-hidden bg-hero">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground"><Sparkles className="h-4 w-4" /> Built with Uganda's Deaf community</span>
              <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] sm:text-6xl">Learn to Sign.<br /><span className="text-primary">Connect Beyond Words.</span></h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">Go from zero to everyday conversations in Ugandan Sign Language with structured paths, clear video demonstrations, captions and real-life practice.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="h-12 px-6 text-base"><Link to="/signup">Start learning free <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base"><Link to="/courses"><PlayCircle className="mr-1 h-4 w-4" /> Browse courses</Link></Button>
              </div>
              <dl className="mt-10 flex flex-wrap gap-8">
                {[["11k+", "learners"], ["1,200+", "signs"], ["4.9", "average rating"]].map(([v, l]) => (
                  <div key={l}><dt className="sr-only">{l}</dt><dd className="text-2xl font-extrabold">{v}</dd><p className="text-sm text-muted-foreground">{l}</p></div>
                ))}
              </dl>
            </div>
            <div className="relative">
              <img src={hero} alt="A woman signing with a Deaf child at home" className="aspect-[1200/1408] w-full rounded-[2rem] object-cover shadow-elevated" width={1200} height={1408} />
              <div className="absolute -left-4 bottom-8 rounded-2xl border border-border bg-card p-4 shadow-elevated sm:-left-8">
                <p className="text-xs text-muted-foreground">Today's sign</p>
                <p className="text-lg font-bold">“Thank you”</p>
                <p className="flex items-center gap-1 text-xs text-success"><CheckCircle2 className="h-3 w-3" /> 12-day streak</p>
              </div>
            </div>
          </div>
        </section>

        <Section eyebrow="Why it matters" title="Over a million Ugandans are Deaf or hard of hearing" sub="Most hearing people around them can't sign. Every new signer opens a door — at home, at the clinic, at school and at work.">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              [Users, "Belonging", "Deaf children thrive when their family signs. Language at home builds confidence and connection."],
              [HeartPulse, "Safety & dignity", "Clear communication in clinics and public services prevents mistakes and protects privacy."],
              [TrendingUp, "Opportunity", "Inclusive schools and businesses unlock talent and serve every customer."],
            ].map(([Icon, t, d]) => { const I = Icon as typeof Users; return (
              <div key={t as string} className="rounded-2xl border border-border bg-card p-7 shadow-soft">
                <I className="h-8 w-8 text-primary" /><h3 className="mt-4 text-lg font-bold">{t as string}</h3><p className="mt-2 text-muted-foreground">{d as string}</p>
              </div>); })}
          </div>
        </Section>

        <Section id="paths" eyebrow="Learning paths" title="A path designed for your life" className="bg-card">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {learningPaths.map((p, i) => { const I = [Baby, HeartPulse, GraduationCap, Briefcase][i]!; return (
              <Link key={p.id} to="/courses" className="group rounded-2xl border border-border bg-background p-6 transition hover:-translate-y-1 hover:shadow-elevated">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-secondary text-primary"><I className="h-6 w-6" /></span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{p.audience}</p>
                <h3 className="mt-1 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                <p className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary">{p.course_slugs.length} courses <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></p>
              </Link>); })}
          </div>
        </Section>

        <Section id="how" eyebrow="How it works" title="From your first sign to real conversations">
          <ol className="grid gap-6 md:grid-cols-4">
            {[["Tell us your goal", "A two-minute questionnaire tailors your path."], ["Watch & learn", "Short lessons with clear demos, captions and slow motion."], ["Practise", "Quizzes, matching and vocabulary review lock it in."], ["Use it for real", "Scenario practice prepares you for real conversations."]].map(([t, d], i) => (
              <li key={t} className="relative rounded-2xl border border-border bg-card p-6 shadow-soft">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-gradient font-bold text-primary-foreground">{i + 1}</span>
                <h3 className="mt-4 font-bold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </li>))}
          </ol>
        </Section>

        <Section eyebrow="Platform" title="Everything you need to sign with confidence" className="bg-secondary/50">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[[PlayCircle, "HD sign demonstrations", "Front-facing videos by Deaf instructors."], [Repeat, "Slow-motion & replay", "Watch at 0.5× and loop tricky signs."], [Captions, "Captions & transcripts", "Every lesson is fully captioned."], [MessagesSquare, "Real-world scenarios", "Practise clinic, classroom and counter conversations."], [Target, "Progress tracking", "Streaks, hours and signs mastered."], [GraduationCap, "Instructor-led", "Courses reviewed by certified UGSL teachers."]].map(([Icon, t, d]) => { const I = Icon as typeof Users; return (
              <div key={t as string} className="flex gap-4 rounded-2xl bg-card p-6 shadow-soft"><I className="h-6 w-6 shrink-0 text-primary" /><div><h3 className="font-bold">{t as string}</h3><p className="mt-1 text-sm text-muted-foreground">{d as string}</p></div></div>); })}
          </div>
        </Section>

        <Section eyebrow="Who it's for" title="Built for every part of Ugandan life" sub="Wherever you meet Deaf people — at home, at the clinic, in class or at the counter — UGSL prepares you to connect.">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {([["family", "Families", "Talk, play and share feelings with your Deaf child.", "rounded-3xl"], ["healthcare", "Healthcare", "Take histories, explain treatment and comfort patients.", "rounded-full"], ["education", "Educators", "Run inclusive lessons for Deaf learners.", "rounded-3xl"], ["business", "Businesses", "Serve Deaf customers at banks, shops and kiosks.", "rounded-full"]] as const).map(([k, t, d, shape]) => (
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

        <Section eyebrow="Testimonials" title="Learners across Uganda" className="bg-card">
          <div className="grid gap-6 md:grid-cols-3">
            {[["Esther A.", "Parent, Gulu", "My son finally tells me about his day. We sign at dinner now."], ["Dr. Moses K.", "Clinician, Mulago", "I can greet patients and ask about pain without waiting for an interpreter."], ["Ruth N.", "Teacher, Mbarara", "My Deaf pupils participate in every lesson. The classroom feels different."]].map(([n = "", r, q]) => (
              <figure key={n} className="rounded-2xl border border-border bg-background p-6">
                <div className="flex gap-0.5 text-warm" aria-label="5 stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
                <blockquote className="mt-4">“{q}”</blockquote>
                <figcaption className="mt-4 text-sm"><span className="font-bold">{n}</span> <span className="text-muted-foreground">· {r}</span></figcaption>
              </figure>))}
          </div>
        </Section>

        <Section id="pricing" eyebrow="Pricing" title="Start free. Grow when you're ready.">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {[["Free", "UGX 0", "Foundations taster, 50 signs, daily practice", false], ["Learner Plus", "UGX 25,000/mo", "All courses, scenarios, certificates", true], ["Institutions", "Custom", "Team dashboards, cohort tracking, onboarding", false]].map(([n, p, d, hi]) => (
              <div key={n as string} className={`rounded-3xl border p-8 ${hi ? "border-primary bg-brand-gradient text-primary-foreground shadow-elevated" : "border-border bg-card"}`}>
                <h3 className="font-bold">{n as string}</h3><p className="mt-3 text-3xl font-extrabold">{p as string}</p>
                <p className={`mt-3 text-sm ${hi ? "opacity-90" : "text-muted-foreground"}`}>{d as string}</p>
                <Button asChild className="mt-6 w-full" variant={hi ? "secondary" : "outline"}><Link to="/signup">{n === "Institutions" ? "Talk to us" : "Get started"}</Link></Button>
              </div>))}
          </div>
        </Section>

        <Section id="faq" eyebrow="FAQ" title="Questions, answered" className="bg-card">
          <Accordion type="single" collapsible className="mx-auto max-w-3xl">
            {[["Is UGSL different from American or British Sign Language?", "Yes. Ugandan Sign Language is a distinct language, officially recognised in Uganda's Constitution, with its own vocabulary and grammar."], ["Do I need any experience?", "No. Foundations starts from zero and builds step by step."], ["Who creates the lessons?", "Deaf instructors and certified UGSL teachers create and review every lesson."], ["Can my organisation train a team?", "Yes. Institution plans include cohort management and progress reports."], ["Is it accessible?", "All lessons include captions, transcripts, keyboard navigation and high-contrast visuals."]].map(([q = "", a]) => (
              <AccordionItem key={q} value={q}><AccordionTrigger className="text-left text-base font-semibold">{q}</AccordionTrigger><AccordionContent className="text-muted-foreground">{a}</AccordionContent></AccordionItem>))}
          </Accordion>
        </Section>

        <section className="px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-5xl rounded-[2rem] bg-brand-gradient p-10 text-center text-primary-foreground shadow-elevated sm:p-16">
            <h2 className="text-3xl font-extrabold sm:text-4xl">Your first sign is five minutes away.</h2>
            <p className="mx-auto mt-4 max-w-xl opacity-90">Join thousands of Ugandans building a more inclusive country, one conversation at a time.</p>
            <Button asChild size="lg" variant="secondary" className="mt-8 h-12 px-8 text-base"><Link to="/signup">Create your free account</Link></Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
