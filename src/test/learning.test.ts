import { describe, expect, it } from "vitest";
import { startingCourse, learningCourses, isCorrectAnswer } from "@/lib/learning";
import { courses, exercises } from "@/lib/api/mock-data";

describe("Learning choices", () => {
  it("starts beginners in foundations", () =>
    expect(startingCourse.beginner).toBe("ugsl-foundations"));
  it("does not offer inclusive educator courses", () =>
    expect(learningCourses(courses).some((c) => c.slug === "inclusive-classroom")).toBe(false));
  it("checks a quiz answer rather than accepting every choice", () => {
    const exercise = exercises[0];
    if (!exercise) throw new Error("Missing exercise");
    expect(isCorrectAnswer(exercise, 1)).toBe(true);
    expect(isCorrectAnswer(exercise, 0)).toBe(false);
  });
});
