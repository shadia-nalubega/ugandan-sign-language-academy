import { Link } from "@tanstack/react-router";
import { Clock, PlayCircle, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Course } from "@/lib/api/types";
import { courseImage } from "@/lib/course-images";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      to="/courses/$slug"
      params={{ slug: course.slug }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition hover:-translate-y-1 hover:shadow-elevated"
    >
      <div className="relative grid aspect-video place-items-center overflow-hidden text-primary-foreground">
        <img
          src={courseImage(course.slug)}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-foreground/25" aria-hidden />
        <PlayCircle
          className="relative h-12 w-12 drop-shadow transition group-hover:scale-110"
          aria-hidden
        />
        <Badge variant="secondary" className="absolute left-3 top-3 capitalize">
          {course.level}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          {course.category.replace("_", " ")}
        </p>
        <h3 className="mt-1 text-lg font-bold">{course.title}</h3>
        <p className="mt-1 flex-1 text-sm text-muted-foreground">{course.subtitle}</p>
        <div className="mt-4 flex gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {course.duration_hours}h
          </span>
          <span>{course.lessons_count} lessons</span>
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {course.enrolled_count.toLocaleString()}
          </span>
        </div>
      </div>
    </Link>
  );
}
