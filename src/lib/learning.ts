import type { Course, Exercise, Level } from "./api/types";

export const startingCourse: Record<Level, string> = {
  beginner: "ugsl-foundations",
  intermediate: "ugsl-for-healthcare",
  advanced: "conversational-ugsl",
};

export const learningCourses = (courses: Course[]) =>
  courses.filter((course) => course.category !== "education" && course.is_published);
export function isCorrectAnswer(exercise: Exercise, answer: number) {
  return exercise.type !== "matching" && exercise.answer === answer;
}
