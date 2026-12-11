export type TeacherLessonStatus = "Published" | "Pending Review" | "Changes Requested" | "Draft";

export interface TeacherDemoLesson {
  id: string;
  title: string;
  status: TeacherLessonStatus;
  lastUpdated: string;
  learnersReached: number | null;
}

export interface TeacherDemoModule {
  id: string;
  title: string;
  level: "beginner" | "intermediate" | "advanced";
  description: string;
  lastUpdated: string;
  lessons: TeacherDemoLesson[];
}

export const teacherDemoModules: TeacherDemoModule[] = [
  {
    id: "greetings",
    title: "Greetings & Everyday Introductions",
    level: "beginner",
    description: "Essential everyday greetings, polite expressions, and self-introductions in Ugandan Sign Language.",
    lastUpdated: "Dec 08, 2026",
    lessons: [
      { id: "greetings-1", title: "Morning & Afternoon Greetings", status: "Published", lastUpdated: "Dec 02, 2026", learnersReached: 480 },
      { id: "greetings-2", title: "Introducing Your Name & Home", status: "Published", lastUpdated: "Dec 05, 2026", learnersReached: 415 },
      { id: "greetings-3", title: "Asking How Someone Is", status: "Pending Review", lastUpdated: "Dec 07, 2026", learnersReached: null },
      { id: "greetings-4", title: "Polite Farewells & Thank You", status: "Changes Requested", lastUpdated: "Dec 08, 2026", learnersReached: null },
      { id: "greetings-5", title: "Signs of Respect", status: "Draft", lastUpdated: "Dec 10, 2026", learnersReached: null },
      { id: "greetings-6", title: "Practising a First Conversation", status: "Published", lastUpdated: "Dec 08, 2026", learnersReached: 302 },
    ],
  },
  {
    id: "family",
    title: "Family Members & Relationships",
    level: "beginner",
    description: "Signing for parents, siblings, extended family, and kinship terms in Ugandan culture.",
    lastUpdated: "Dec 10, 2026",
    lessons: [
      { id: "family-1", title: "Immediate Family", status: "Published", lastUpdated: "Dec 04, 2026", learnersReached: 390 },
      { id: "family-2", title: "Siblings & Relatives", status: "Published", lastUpdated: "Dec 06, 2026", learnersReached: 342 },
      { id: "family-3", title: "Introducing Your Family", status: "Pending Review", lastUpdated: "Dec 10, 2026", learnersReached: null },
      { id: "family-4", title: "Family Activities", status: "Published", lastUpdated: "Dec 09, 2026", learnersReached: 285 },
      { id: "family-5", title: "Family Conversation Practice", status: "Draft", lastUpdated: "Dec 10, 2026", learnersReached: null },
    ],
  },
  {
    id: "meals",
    title: "Meal Times & Ugandan Foods",
    level: "intermediate",
    description: "Vocabulary for traditional meals, food preparation, market signs, and dining etiquette.",
    lastUpdated: "Dec 05, 2026",
    lessons: [
      { id: "meals-1", title: "Common Foods & Ingredients", status: "Published", lastUpdated: "Dec 01, 2026", learnersReached: 221 },
      { id: "meals-2", title: "Preparing a Meal", status: "Published", lastUpdated: "Dec 03, 2026", learnersReached: 198 },
      { id: "meals-3", title: "Ordering Food", status: "Pending Review", lastUpdated: "Dec 05, 2026", learnersReached: null },
      { id: "meals-4", title: "At the Market", status: "Changes Requested", lastUpdated: "Dec 05, 2026", learnersReached: null },
    ],
  },
  {
    id: "numbers",
    title: "Numbers & Time Expressions",
    level: "beginner",
    description: "Counting 1 to 100 in context, days of the week, telling time, and calendar signs.",
    lastUpdated: "Nov 28, 2026",
    lessons: [
      { id: "numbers-1", title: "Numbers 1 to 20", status: "Published", lastUpdated: "Nov 20, 2026", learnersReached: 318 },
      { id: "numbers-2", title: "Counting 21 to 100", status: "Published", lastUpdated: "Nov 21, 2026", learnersReached: 276 },
      { id: "numbers-3", title: "Days of the Week", status: "Published", lastUpdated: "Nov 23, 2026", learnersReached: 251 },
      { id: "numbers-4", title: "Months & Dates", status: "Published", lastUpdated: "Nov 24, 2026", learnersReached: 230 },
      { id: "numbers-5", title: "Telling the Time", status: "Published", lastUpdated: "Nov 25, 2026", learnersReached: 204 },
      { id: "numbers-6", title: "Making an Appointment", status: "Published", lastUpdated: "Nov 27, 2026", learnersReached: 186 },
      { id: "numbers-7", title: "Time Conversation Practice", status: "Published", lastUpdated: "Nov 28, 2026", learnersReached: 165 },
    ],
  },
];
