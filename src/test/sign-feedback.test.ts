import { describe, expect, it } from "vitest";
import { assessAttempt } from "@/lib/sign-feedback";

const moving = Array.from({ length: 20 }, (_, i) => ({
  hands: [
    { x: 0.3 + i * 0.01, y: 0.5 },
    { x: 0.7, y: 0.5 },
  ],
}));
describe("assessAttempt", () => {
  it("scores zero when no hands are seen", () => {
    const r = assessAttempt(Array.from({ length: 10 }, () => ({ hands: [] })));
    expect(r.score).toBe(0);
    expect(r.tips[0]).toMatch(/camera frame/);
  });
  it("gives full marks for two visible, smoothly moving hands", () => {
    expect(assessAttempt(moving).score).toBe(100);
  });
  it("flags still hands", () => {
    const still = Array.from({ length: 10 }, () => ({
      hands: [
        { x: 0.5, y: 0.5 },
        { x: 0.6, y: 0.5 },
      ],
    }));
    expect(assessAttempt(still).tips.join()).toMatch(/movement/);
  });
});
