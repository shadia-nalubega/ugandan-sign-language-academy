import type { TeacherLessonStatus } from "@/lib/teacher-demo-data";

const colors: Record<TeacherLessonStatus, string> = {
  Published: "bg-success/15 text-success",
  "Pending Review": "bg-warm/25 text-foreground",
  "Changes Requested": "bg-destructive/15 text-destructive",
  Draft: "bg-muted text-muted-foreground",
};

export function TeacherStatusPill({ status }: { status: TeacherLessonStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${colors[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
