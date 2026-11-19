import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, ChevronLeft, ChevronRight, Eye, Hand } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app/app-shell";
import { SignPlayer } from "@/components/app/sign-player";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { coursesApi, progressApi } from "@/lib/api/services";

export const Route = createFileRoute("/lessons/$lessonId")({
  head: () => ({ meta: [{ title: "Lesson — UGSL" }, { name: "description", content: "Watch the sign demonstration, follow captions and practise at your own pace." }, { property: "og:title", content: "Lesson — UGSL" }, { property: "og:description", content: "Watch the sign demonstration, follow captions and practise at your own pace." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <AppShell><LessonPlayer /></AppShell>,
});

function LessonPlayer() {
  const { lessonId } = Route.useParams();
  const id = Number(lessonId);
  const qc = useQueryClient();
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({ queryKey: ["lesson", id], queryFn: () => coursesApi.lesson(id) });
  const { data: enrollments } = useQuery({ queryKey: ["enrollments"], queryFn: progressApi.enrollments });

  const all = data?.course.modules?.flatMap((m) => m.lessons) ?? [];
  const idx = all.findIndex((l) => l.id === id);
  const prev = all[idx - 1];
  const next = all[idx + 1];
  const done = new Set(enrollments?.find((e) => e.course.slug === data?.course.slug)?.completed_lesson_ids ?? []);

  const complete = useMutation({
    mutationFn: () => progressApi.completeLesson(data!.course.slug, id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["enrollments"] });
      toast.success("Lesson complete!");
      if (next) navigate({ to: "/lessons/$lessonId", params: { lessonId: String(next.id) } });
    },
  });

  if (isLoading) return <Skeleton className="aspect-video rounded-3xl" />;
  if (!data) return <p>Lesson not found.</p>;
  const { lesson, course } = data;
  const captions = lesson.transcript.split(/(?<=\.)\s+/);

  return (
    <div>
      <Link to="/courses/$slug" params={{ slug: course.slug }} className="text-sm text-primary">← {course.title}</Link>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <div><p className="text-sm text-muted-foreground">Lesson {idx + 1} of {all.length}</p><h1 className="text-2xl font-extrabold sm:text-3xl">{lesson.title}</h1></div>
        <div className="flex w-48 items-center gap-2"><Progress value={(done.size / all.length) * 100} className="h-2" aria-label="Course progress" /><span className="text-xs font-semibold">{Math.round((done.size / all.length) * 100)}%</span></div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div>
          <SignPlayer key={lesson.id} videoUrl={lesson.video_url} captions={captions} duration={lesson.duration_minutes * 5} />
          <Tabs defaultValue="signs" className="mt-6">
            <TabsList><TabsTrigger value="signs">Signs in this lesson</TabsTrigger><TabsTrigger value="transcript">Transcript</TabsTrigger></TabsList>
            <TabsContent value="signs" className="grid gap-3 sm:grid-cols-3">
              {lesson.signs.map((s) => <div key={s.word} className="rounded-2xl border border-border bg-card p-4"><Hand className="h-5 w-5 text-primary" /><p className="mt-2 font-bold">{s.word}</p><p className="text-sm text-muted-foreground">{s.description}</p></div>)}
            </TabsContent>
            <TabsContent value="transcript"><p className="rounded-2xl border border-border bg-card p-5 leading-relaxed">{lesson.transcript}</p></TabsContent>
          </Tabs>
        </div>
        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-secondary/60 p-5">
            <h2 className="flex items-center gap-2 font-bold"><Eye className="h-4 w-4 text-primary" />Visual cues</h2>
            <ul className="mt-3 space-y-2 text-sm">{lesson.visual_cues.map((c) => <li key={c} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{c}</li>)}</ul>
          </div>
          <Button className="h-11 w-full" onClick={() => complete.mutate()} disabled={complete.isPending}>
            {done.has(id) ? "Completed — next lesson" : "Mark complete & continue"}
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" disabled={!prev} onClick={() => prev && navigate({ to: "/lessons/$lessonId", params: { lessonId: String(prev.id) } })}><ChevronLeft className="h-4 w-4" />Previous</Button>
            <Button variant="outline" className="flex-1" disabled={!next} onClick={() => next && navigate({ to: "/lessons/$lessonId", params: { lessonId: String(next.id) } })}>Next<ChevronRight className="h-4 w-4" /></Button>
          </div>
          <Button asChild variant="secondary" className="w-full"><Link to="/practice">Practise these signs</Link></Button>
        </aside>
      </div>
    </div>
  );
}
