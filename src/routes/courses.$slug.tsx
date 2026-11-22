import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Circle, Clock, GraduationCap, PlayCircle, Users } from "lucide-react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { coursesApi, progressApi } from "@/lib/api/services";
import { courseImage } from "@/lib/course-images";

export const Route = createFileRoute("/courses/$slug")({
  head: () => ({ meta: [{ title: "Course details — UGSL" }, { name: "description", content: "Course syllabus, lessons and instructor for this Ugandan Sign Language course." }, { property: "og:title", content: "Course details — UGSL" }, { property: "og:description", content: "Course syllabus, lessons and instructor for this Ugandan Sign Language course." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: CourseDetail,
});

function CourseDetail() {
  const { slug } = Route.useParams();
  const { data: course, isLoading } = useQuery({ queryKey: ["course", slug], queryFn: () => coursesApi.detail(slug) });
  const { data: enrollments } = useQuery({ queryKey: ["enrollments"], queryFn: progressApi.enrollments });
  const done = new Set(enrollments?.find((e) => e.course.slug === slug)?.completed_lesson_ids ?? []);
  const first = course?.modules?.[0]?.lessons[0];

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main id="main">
        {isLoading ? <div className="mx-auto max-w-5xl p-10"><Skeleton className="h-64" /></div> : !course ? (
          <div className="p-20 text-center"><h1 className="text-2xl font-bold">Course not found</h1><Button asChild className="mt-4"><Link to="/courses">Back to catalogue</Link></Button></div>
        ) : (<>
          <section className="bg-hero">
            <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_360px]">
              <div>
                <Link to="/courses" className="text-sm text-primary">← All courses</Link>
                <div className="mt-4 flex gap-2"><Badge className="capitalize">{course.level}</Badge><Badge variant="secondary" className="capitalize">{course.category.replace("_", " ")}</Badge></div>
                <h1 className="mt-4 text-4xl font-extrabold">{course.title}</h1>
                <p className="mt-2 text-xl text-muted-foreground">{course.subtitle}</p>
                <p className="mt-6 max-w-2xl">{course.description}</p>
                <div className="mt-6 flex flex-wrap gap-6 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{course.duration_hours} hours</span>
                  <span className="flex items-center gap-1"><PlayCircle className="h-4 w-4" />{course.lessons_count} lessons</span>
                  <span className="flex items-center gap-1"><Users className="h-4 w-4" />{course.enrolled_count.toLocaleString()} learners</span>
                  <span className="flex items-center gap-1"><GraduationCap className="h-4 w-4" />{course.instructor.name}</span>
                </div>
              </div>
              <div className="rounded-3xl border border-border bg-card p-6 shadow-elevated">
                <div className="relative grid aspect-video place-items-center overflow-hidden rounded-2xl text-primary-foreground"><img src={courseImage(course.slug)} alt="" className="absolute inset-0 h-full w-full object-cover" /><span className="absolute inset-0 bg-foreground/25" aria-hidden /><PlayCircle className="relative h-14 w-14 drop-shadow" /></div>
                <p className="mt-5 text-sm text-muted-foreground">Included: captions, transcripts, slow-motion replay, practice quizzes and certificate.</p>
                {first && <Button asChild className="mt-5 h-11 w-full"><Link to="/lessons/$lessonId" params={{ lessonId: String(first.id) }}>{done.size ? "Continue course" : "Start course"}</Link></Button>}
              </div>
            </div>
          </section>
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <h2 className="text-2xl font-extrabold">Curriculum</h2>
            <Accordion type="multiple" defaultValue={course.modules?.map((m) => String(m.id)) ?? []} className="mt-6 rounded-2xl border border-border bg-card px-5">
              {course.modules?.map((m, i) => (
                <AccordionItem key={m.id} value={String(m.id)}>
                  <AccordionTrigger className="font-bold">Module {i + 1}: {m.title}</AccordionTrigger>
                  <AccordionContent><ul className="divide-y divide-border">
                    {m.lessons.map((l) => (
                      <li key={l.id}><Link to="/lessons/$lessonId" params={{ lessonId: String(l.id) }} className="flex items-center gap-3 py-3 hover:text-primary">
                        {done.has(l.id) ? <CheckCircle2 className="h-5 w-5 text-success" aria-label="Completed" /> : <Circle className="h-5 w-5 text-muted-foreground" aria-label="Not started" />}
                        <span className="flex-1">{l.title}</span><span className="text-xs text-muted-foreground">{l.duration_minutes} min</span>
                      </Link></li>))}
                  </ul></AccordionContent>
                </AccordionItem>))}
            </Accordion>
          </section>
        </>)}
      </main>
      <SiteFooter />
    </div>
  );
}
