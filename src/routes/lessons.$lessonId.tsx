import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app/app-shell";
import { SignPlayer } from "@/components/app/sign-player";
import { ChoiceActivity } from "@/components/app/practice-activities";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { coursesApi, progressApi } from "@/lib/api/services";
import { courseImage } from "@/lib/course-images";

export const Route = createFileRoute("/lessons/$lessonId")({
  head: () => ({
    meta: [
      { title: "Study and practise — UGSL" },
      {
        name: "description",
        content:
          "Watch a Ugandan Sign Language lesson and practise with quizzes, self assessment and real-world tryouts.",
      },
      { property: "og:title", content: "Study and practise — UGSL" },
      { property: "og:description", content: "Learn signs and practise at your own pace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LessonPlayer,
});

function LessonPlayer() {
  const { lessonId } = Route.useParams();
  const id = Number(lessonId);
  const qc = useQueryClient();
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({
    queryKey: ["lesson", id],
    queryFn: () => coursesApi.lesson(id),
  });
  const { data: enrollments } = useQuery({
    queryKey: ["enrollments"],
    queryFn: progressApi.enrollments,
  });
  const all = data?.course.modules?.flatMap((m) => m.lessons) ?? [];
  const idx = all.findIndex((l) => l.id === id);
  const prev = all[idx - 1];
  const next = all[idx + 1];
  const done = new Set(
    enrollments?.find((e) => e.course.slug === data?.course.slug)?.completed_lesson_ids ?? [],
  );
  const complete = useMutation({
    mutationFn: () => {
      if (!data) throw new Error("Lesson unavailable");
      return progressApi.completeLesson(data.course.slug, id);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["enrollments"] });
      toast.success("Lesson complete!");
    },
    onError: () => toast.error("Progress could not be saved. Please try again."),
  });
  if (isLoading) return <Skeleton className="m-8 aspect-video" />;
  if (!data) return <p className="p-8">Lesson not found.</p>;
  const { lesson, course } = data;
  return (
    <AppShell roles={["learner"]}>
      <Link
        to="/courses/$slug"
        params={{ slug: course.slug }}
        className="text-sm font-semibold text-primary"
      >
        Back to {course.title}
      </Link>
      <header className="mb-6 mt-4 border-b border-border pb-5">
        <p className="text-xs font-semibold uppercase text-primary">
          {course.level} course · Lesson {idx + 1} of {all.length}
        </p>
        <h1 className="mt-3 text-2xl font-bold sm:text-3xl">{lesson.title}</h1>
      </header>
      <SignPlayer
        key={lesson.id}
        videoUrl={lesson.video_url}
        poster={courseImage(course.slug)}
        captions={lesson.transcript.split(/(?<=\.)\s+/)}
        duration={lesson.duration_minutes * 5}
        showTranscript
        allowFullscreen
      />
      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Practice what you learned</h2>
          <Button
            variant="outline"
            onClick={() => complete.mutate()}
            disabled={complete.isPending || done.has(id)}
          >
            <CheckCircle2 />
            {done.has(id) ? "Completed" : "Mark complete"}
          </Button>
        </div>
        <Tabs key={id} defaultValue="lesson" className="mt-5">
          <TabsList className="grid h-auto w-full grid-cols-2 sm:grid-cols-4">
            <TabsTrigger value="lesson">Lesson</TabsTrigger>
            <TabsTrigger value="quiz">Quiz</TabsTrigger>
            <TabsTrigger value="self">Self Assessment</TabsTrigger>
            <TabsTrigger value="tryout">Tryout</TabsTrigger>
          </TabsList>
          <TabsContent value="lesson">
            <div className="py-5">
              <h3 className="font-bold">Signs in this lesson</h3>
              <div className="mt-3 divide-y divide-border">
                {lesson.signs.map((s) => (
                  <div key={s.word} className="py-4">
                    <p className="font-semibold">{s.word}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{s.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
          <TabsContent value="quiz">
            <ChoiceActivity />
          </TabsContent>
          <TabsContent value="self">
            <SelfAssessment key={id} cues={lesson.visual_cues} />
          </TabsContent>
          <TabsContent value="tryout">
            <ChoiceActivity type="scenario" />
          </TabsContent>
        </Tabs>
      </section>
      <div className="mt-8 flex justify-between gap-3 border-t border-border pt-5">
        <Button
          variant="outline"
          disabled={!prev}
          onClick={() =>
            prev && navigate({ to: "/lessons/$lessonId", params: { lessonId: String(prev.id) } })
          }
        >
          Previous lesson
        </Button>
        <Button
          disabled={!next}
          onClick={() =>
            next && navigate({ to: "/lessons/$lessonId", params: { lessonId: String(next.id) } })
          }
        >
          Next lesson
        </Button>
      </div>
    </AppShell>
  );
}

function SelfAssessment({ cues }: { cues: string[] }) {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  return (
    <div className="py-5">
      <h3 className="text-xl font-bold">How confident do you feel?</h3>
      <div className="mt-5 space-y-4">
        {cues.map((cue) => (
          <label key={cue} className="flex cursor-pointer items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={checked.has(cue)}
              onChange={(e) => {
                const next = new Set(checked);
                if (e.target.checked) next.add(cue);
                else next.delete(cue);
                setChecked(next);
              }}
              className="mt-0.5 h-4 w-4 accent-primary"
            />
            {cue}
          </label>
        ))}
      </div>
      <p role="status" className="mt-5 text-sm text-primary">
        {checked.size === cues.length
          ? "Ready for your next lesson!"
          : `${checked.size} of ${cues.length} skills feel confident`}
      </p>
    </div>
  );
}
