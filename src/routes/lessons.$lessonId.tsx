import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { ChoiceActivity } from "@/components/app/practice-activities";
import { CoursePlaylist, StudyLayout } from "@/components/app/study-layout";
import { SignPlayer } from "@/components/app/sign-player";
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
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["lesson", id],
    queryFn: () => coursesApi.lesson(id),
  });
  const { data: enrollments } = useQuery({
    queryKey: ["enrollments"],
    queryFn: progressApi.enrollments,
  });
  const allLessons = data?.course.modules?.flatMap((module) => module.lessons) ?? [];
  const lessonIndex = allLessons.findIndex((lesson) => lesson.id === id);
  const previous = lessonIndex > 0 ? allLessons[lessonIndex - 1] : undefined;
  const next = lessonIndex >= 0 ? allLessons[lessonIndex + 1] : undefined;
  const completedIds = new Set(
    enrollments?.find((enrollment) => enrollment.course.slug === data?.course.slug)
      ?.completed_lesson_ids ?? [],
  );
  const complete = useMutation({
    mutationFn: () => {
      if (!data) throw new Error("Lesson unavailable");
      return progressApi.completeLesson(data.course.slug, id);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["enrollments"] });
      toast.success("Lesson complete!");
    },
    onError: () => toast.error("Progress could not be saved. Please try again."),
  });

  if (isLoading) return <Skeleton className="m-8 aspect-video" />;
  if (isError)
    return (
      <p className="p-8" role="alert">
        This lesson could not be loaded. Please try again.
      </p>
    );
  if (!data) return <p className="p-8">Lesson not found.</p>;

  const { lesson, course } = data;
  const currentLessonNumber = lessonIndex >= 0 ? lessonIndex + 1 : 1;
  const sidebar = (
    <CoursePlaylist course={course} activeLessonId={id} completedLessonIds={completedIds} />
  );

  return (
    <StudyLayout
      title={lesson.title}
      subtitle={`${course.title} · Lesson ${currentLessonNumber} of ${allLessons.length}`}
      level={course.level}
      backTo={{ to: "/courses/$slug", params: { slug: course.slug } }}
      backLabel="Course overview"
      sidebar={sidebar}
    >
      <SignPlayer
        key={lesson.id}
        videoUrl={lesson.video_url}
        poster={courseImage(course.slug)}
        captions={lesson.transcript.split(/(?<=\.)\s+/)}
        duration={lesson.duration_minutes * 5}
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Take your time. You can replay and slow down the signing.
        </p>
        <Button
          variant={completedIds.has(id) ? "secondary" : "outline"}
          onClick={() => complete.mutate()}
          disabled={complete.isPending || completedIds.has(id)}
        >
          <CheckCircle2 />
          {complete.isPending ? "Saving…" : completedIds.has(id) ? "Completed" : "Mark complete"}
        </Button>
      </div>

      <Tabs defaultValue="overview" className="mt-6">
        <TabsList
          aria-label="Lesson sections"
          className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-none border-b border-border bg-transparent p-0 text-muted-foreground"
        >
          <TabsTrigger
            value="overview"
            className="rounded-none border-b-2 border-transparent px-3 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="signs"
            className="rounded-none border-b-2 border-transparent px-3 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            Signs
          </TabsTrigger>
          <TabsTrigger
            value="practice"
            className="rounded-none border-b-2 border-transparent px-3 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            Practice
          </TabsTrigger>
          <TabsTrigger
            value="vocabulary"
            className="rounded-none border-b-2 border-transparent px-3 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            Vocabulary
          </TabsTrigger>
          <TabsTrigger
            value="transcript"
            className="rounded-none border-b-2 border-transparent px-3 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            Transcript
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="py-5">
          <h2 className="text-lg font-bold">About this lesson</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">{lesson.transcript}</p>
          <h3 className="mt-6 font-semibold">Learning points</h3>
          <ul className="mt-3 space-y-3">
            {lesson.visual_cues.map((cue) => (
              <li key={cue} className="flex items-start gap-2.5 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{cue}</span>
              </li>
            ))}
          </ul>
        </TabsContent>
        <TabsContent value="signs" className="py-5">
          <h2 className="text-lg font-bold">Signs in this lesson</h2>
          <div className="mt-3 divide-y divide-border">
            {lesson.signs.map((sign) => (
              <article key={sign.word} className="py-4">
                <h3 className="font-semibold">{sign.word}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{sign.description}</p>
              </article>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="practice" className="py-5">
          <h2 className="text-lg font-bold">Practice what you learned</h2>
          <div className="mt-4 grid gap-6 lg:grid-cols-2">
            <section>
              <h3 className="font-semibold">Quick quiz</h3>
              <ChoiceActivity />
            </section>
            <section>
              <h3 className="font-semibold">Real-world tryout</h3>
              <ChoiceActivity type="scenario" />
            </section>
          </div>
          <SelfAssessment cues={lesson.visual_cues} />
        </TabsContent>
        <TabsContent value="vocabulary" className="py-5">
          <h2 className="text-lg font-bold">Vocabulary from this lesson</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {lesson.signs.map((sign) => (
              <article key={sign.word} className="rounded-lg border border-border bg-card p-4">
                <h3 className="font-semibold">{sign.word}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{sign.description}</p>
              </article>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="transcript" className="py-5">
          <h2 className="text-lg font-bold">Lesson transcript</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
            {lesson.transcript}
          </p>
        </TabsContent>
      </Tabs>

      <div className="mt-5 flex justify-between gap-3 border-t border-border pt-5">
        <Button
          variant="outline"
          disabled={!previous}
          onClick={() =>
            previous &&
            navigate({ to: "/lessons/$lessonId", params: { lessonId: String(previous.id) } })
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
    </StudyLayout>
  );
}

function SelfAssessment({ cues }: { cues: string[] }) {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  return (
    <section className="mt-6 border-t border-border pt-5">
      <h3 className="text-lg font-bold">How confident do you feel?</h3>
      <div className="mt-4 space-y-4">
        {cues.map((cue) => (
          <label key={cue} className="flex cursor-pointer items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={checked.has(cue)}
              onChange={(event) => {
                const updated = new Set(checked);
                if (event.target.checked) updated.add(cue);
                else updated.delete(cue);
                setChecked(updated);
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
    </section>
  );
}
