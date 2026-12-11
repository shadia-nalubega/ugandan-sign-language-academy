/** Typed service layer. Each function calls the Django API, or demo data when VITE_API_BASE_URL is unset. */
import { api, delay, tokenStore, USE_MOCK } from "./client";
import * as m from "./mock-data";
import type {
  AdminOverview,
  AuthResponse,
  Course,
  Enrollment,
  Exercise,
  LearnerStats,
  LearningPath,
  Lesson,
  OnboardingPayload,
  Paginated,
  StudentProgress,
  User,
  VocabCard,
} from "./types";

const MOCK_USER = "ugsl.mockUser";
const mockSession = (user: User): AuthResponse => {
  localStorage.setItem(MOCK_USER, JSON.stringify(user));
  tokenStore.set("demo-access", "demo-refresh");
  return { access: "demo-access", refresh: "demo-refresh", user };
};

export const authApi = {
  async login(email: string, password: string): Promise<AuthResponse> {
    if (!USE_MOCK) {
      const r = await api<AuthResponse>("/auth/login/", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      tokenStore.set(r.access, r.refresh);
      return r;
    }
    await delay();
    const key = email.startsWith("admin")
      ? "admin"
      : email.startsWith("instructor")
        ? "instructor"
        : "learner";
    const base = m.demoUsers[key]!;
    return mockSession({ ...base, email });
  },
  async register(data: {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
  }): Promise<{ detail: string }> {
    if (!USE_MOCK) return api("/auth/register/", { method: "POST", body: JSON.stringify(data) });
    await delay();
    localStorage.setItem(
      MOCK_USER,
      JSON.stringify({
        ...m.demoUsers["learner"]!,
        id: 100,
        ...data,
        password: undefined,
        is_verified: false,
        onboarded: false,
      }),
    );
    return { detail: "Verification email sent." };
  },
  async verifyEmail(email: string, code: string): Promise<AuthResponse> {
    if (!USE_MOCK) {
      const r = await api<AuthResponse>("/auth/verify-email/", {
        method: "POST",
        body: JSON.stringify({ email, code }),
      });
      tokenStore.set(r.access, r.refresh);
      return r;
    }
    await delay();
    const stored = JSON.parse(localStorage.getItem(MOCK_USER) ?? "null") as User | null;
    return mockSession({
      ...(stored ?? m.demoUsers["learner"]!),
      email,
      is_verified: true,
      onboarded: false,
    });
  },
  async forgotPassword(email: string): Promise<{ detail: string }> {
    if (!USE_MOCK)
      return api("/auth/password/reset/", { method: "POST", body: JSON.stringify({ email }) });
    await delay();
    return { detail: "If an account exists, a reset link has been sent." };
  },
  async me(): Promise<User | null> {
    if (!tokenStore.access) return null;
    if (!USE_MOCK) return api<User>("/auth/me/");
    return JSON.parse(localStorage.getItem(MOCK_USER) ?? "null") as User | null;
  },
  async onboarding(payload: OnboardingPayload): Promise<User> {
    if (!USE_MOCK)
      return api<User>("/learners/onboarding/", { method: "POST", body: JSON.stringify(payload) });
    await delay();
    const u = {
      ...(JSON.parse(localStorage.getItem(MOCK_USER) ?? "null") as User),
      onboarded: true,
    };
    localStorage.setItem(MOCK_USER, JSON.stringify(u));
    return u;
  },
  logout() {
    tokenStore.clear();
    localStorage.removeItem(MOCK_USER);
  },
};

export const coursesApi = {
  async list(): Promise<Course[]> {
    if (!USE_MOCK) return (await api<Paginated<Course>>("/courses/")).results;
    await delay();
    return m.courses.filter((c) => c.is_published);
  },
  async detail(slug: string): Promise<Course | null> {
    if (!USE_MOCK) return api<Course>(`/courses/${slug}/`);
    await delay();
    return m.courses.find((c) => c.slug === slug) ?? null;
  },
  async lesson(id: number): Promise<{ lesson: Lesson; course: Course } | null> {
    if (!USE_MOCK) {
      const lesson = await api<Lesson>(`/lessons/${id}/`);
      const course = await api<Course>(`/lessons/${id}/course/`);
      return { lesson, course };
    }
    await delay(150);
    for (const course of m.courses)
      for (const mo of course.modules ?? []) {
        const lesson = mo.lessons.find((l) => l.id === id);
        if (lesson) return { lesson, course };
      }
    return null;
  },
  async paths(): Promise<LearningPath[]> {
    if (!USE_MOCK) return api<LearningPath[]>("/learning-paths/");
    await delay();
    return m.learningPaths;
  },
};

const PROGRESS = "ugsl.progress";
const progressKey = () => {
  try {
    const u = JSON.parse(localStorage.getItem("ugsl.mockUser") ?? "null") as { id?: number } | null;
    return u?.id != null ? String(u.id) : "anon";
  } catch {
    return "anon";
  }
};
const readProgress = (): Record<string, number[]> => {
  try {
    const all = JSON.parse(localStorage.getItem(PROGRESS) ?? "{}") as Record<
      string,
      Record<string, number[]>
    >;
    return all[progressKey()] ?? {};
  } catch {
    return {};
  }
};
const writeProgress = (p: Record<string, number[]>) => {
  const all = (() => {
    try {
      return JSON.parse(localStorage.getItem(PROGRESS) ?? "{}") as Record<
        string,
        Record<string, number[]>
      >;
    } catch {
      return {};
    }
  })();
  all[progressKey()] = p;
  localStorage.setItem(PROGRESS, JSON.stringify(all));
};

export const progressApi = {
  async stats(): Promise<LearnerStats> {
    if (!USE_MOCK) return api<LearnerStats>("/progress/stats/");
    await delay();
    return m.learnerStats;
  },
  async enrollments(): Promise<Enrollment[]> {
    if (!USE_MOCK) return api<Enrollment[]>("/progress/enrollments/");
    await delay();
    const p = readProgress();
    return Object.entries(p).map(([slug, done]) => {
      const course = m.courses.find((c) => c.slug === slug)!;
      const all = (course.modules ?? []).flatMap((mo) => mo.lessons.map((l) => l.id));
      const next = all.find((id) => !done.includes(id)) ?? all[0] ?? null;
      return {
        course,
        completed_lesson_ids: done,
        last_lesson_id: next,
        progress_percent: Math.round((done.length / all.length) * 100),
      };
    });
  },
  async completeLesson(courseSlug: string, lessonId: number): Promise<void> {
    if (!USE_MOCK) {
      await api(`/progress/lessons/${lessonId}/complete/`, { method: "POST" });
      return;
    }
    const p = readProgress();
    const set = new Set(p[courseSlug] ?? []);
    set.add(lessonId);
    p[courseSlug] = [...set];
    writeProgress(p);
  },
};

export const practiceApi = {
  async vocab(): Promise<VocabCard[]> {
    if (!USE_MOCK) return api("/exercises/vocabulary/");
    await delay();
    return m.vocab;
  },
  async exercises(): Promise<Exercise[]> {
    if (!USE_MOCK) return api("/exercises/");
    await delay();
    return m.exercises;
  },
  async submit(exerciseId: number, correct: boolean): Promise<void> {
    if (!USE_MOCK)
      await api("/assessments/attempts/", {
        method: "POST",
        body: JSON.stringify({ exercise: exerciseId, is_correct: correct }),
      });
  },
};

export const instructorApi = {
  async courses(): Promise<Course[]> {
    if (!USE_MOCK) return api("/instructor/courses/");
    await delay();
    return m.courses.filter((c) => c.instructor.id === 2);
  },
  async students(): Promise<StudentProgress[]> {
    if (!USE_MOCK) return api("/instructor/students/");
    await delay();
    return m.studentProgress;
  },
};

export const adminApi = {
  async overview(): Promise<AdminOverview> {
    if (!USE_MOCK) return api("/admin/overview/");
    await delay();
    return m.adminOverview;
  },
  async users(): Promise<User[]> {
    if (!USE_MOCK) return (await api<Paginated<User>>("/admin/users/")).results;
    await delay();
    return m.adminUsers;
  },
  async courses(): Promise<Course[]> {
    if (!USE_MOCK) return (await api<Paginated<Course>>("/admin/courses/")).results;
    await delay();
    return m.courses;
  },
};
