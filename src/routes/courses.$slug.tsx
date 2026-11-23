import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Clock, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { StudyLayout } from "@/components/app/study-layout";
import { coursesApi, progressApi } from "@/lib/api/services";
import { courseImage } from "@/lib/course-images";

export const Route = createFileRoute("/courses/$slug")({
  head: () => ({ meta: [{ title: "Course overview — UGSL" }, { name: "description", content: "Explore your Ugandan Sign Language course topics and start your first lesson." }, { property: "og:title", content: "Course overview — UGSL" }, { property: "og:description", content: "Explore course topics and start learning Ugandan Sign Language." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: CourseDetail,
});

function CourseDetail() {
  const { slug } = Route.useParams();
  const { data: course, isLoading } = useQuery({ queryKey: ["course", slug], queryFn: () => coursesApi.detail(slug) });
  const { data: enrollments } = useQuery({ queryKey: ["enrollments"], queryFn: progressApi.enrollments });
  const done = new Set(enrollments?.find((e) => e.course.slug === slug)?.completed_lesson_ids ?? []);
  if (isLoading) return <Skeleton className="m-8 h-64" />;
  if (!course) return <main className="p-8"><h1>Course not found</h1><Link to="/courses">Back to courses</Link></main>;
  const first = course.modules?.[0]?.lessons[0];
  return <StudyLayout course={course} completed={done}>
    <Link to="/start" className="text-sm text-primary">← Back</Link>
    <header className="mt-6 border-b border-border pb-6"><p className="text-xs font-bold uppercase text-primary">{course.level} course</p><h1 className="mt-3 text-3xl font-bold">{course.title}</h1><p className="mt-2 text-muted-foreground">{course.subtitle}</p></header>
    <section className="py-8"><img src={courseImage(slug)} alt="Your Ugandan Sign Language course" className="aspect-video max-h-80 w-full rounded-lg object-cover object-top" /><p className="mt-8 text-xs font-bold uppercase text-primary">Overview</p><h2 className="mt-3 text-2xl font-bold">What you'll learn</h2><p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{course.description}</p><ul className="mt-5 space-y-2 text-sm">{course.modules?.map((m) => <li key={m.id} className="flex items-center gap-2"><ArrowRight className="h-4 w-4 text-primary" />{m.title}</li>)}</ul><div className="mt-6 flex flex-wrap gap-5 text-sm text-muted-foreground"><span className="flex items-center gap-2"><Clock className="h-4 w-4" />{course.duration_hours} hours</span><span className="flex items-center gap-2"><PlayCircle className="h-4 w-4" />{course.lessons_count} lessons</span></div>{first && <Button asChild variant="emphasis" className="mt-8"><Link to="/lessons/$lessonId" params={{ lessonId: String(first.id) }}>Start Lesson<ArrowRight /></Link></Button>}</section>
  </StudyLayout>;
}
