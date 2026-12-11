import type {
  AdminOverview,
  Course,
  Exercise,
  LearnerStats,
  LearningPath,
  Lesson,
  Module,
  StudentProgress,
  User,
  VocabCard,
} from "./types";

const mkLessons = (moduleId: number, titles: string[]): Lesson[] =>
  titles.map((title, i) => ({
    id: moduleId * 100 + i + 1,
    module_id: moduleId,
    title,
    order: i + 1,
    duration_minutes: 6 + ((i * 3) % 7),
    video_url: null,
    transcript: `In this lesson, "${title}", watch the instructor's hands, face and body. Ugandan Sign Language uses facial expression as grammar — raised eyebrows mark yes/no questions, while furrowed brows mark who/what/where questions. Repeat each sign three times, then practise with the slow-motion replay.`,
    visual_cues: [
      "Dominant hand leads the movement",
      "Keep signs within the signing space (head to waist)",
      "Match your facial expression to the meaning",
    ],
    signs: [
      {
        word: title.split(" ")[0] ?? "Sign",
        description: "Flat hand, palm facing out, small arc from the forehead outward.",
      },
      { word: "Thank you", description: "Fingertips touch the chin, then move forward and down." },
      { word: "Please", description: "Flat hand circles on the chest." },
    ],
  }));

const mod = (id: number, course_id: number, title: string, lessons: string[]): Module => ({
  id,
  course_id,
  title,
  order: id % 10,
  lessons: mkLessons(id, lessons),
});

export const courses: Course[] = [
  {
    id: 1,
    slug: "ugsl-foundations",
    title: "UGSL Foundations",
    subtitle: "Your first 100 signs and the basics of visual grammar",
    description:
      "Start from zero. Learn the manual alphabet, greetings, numbers and the facial grammar that makes Ugandan Sign Language expressive.",
    level: "beginner",
    category: "foundations",
    duration_hours: 8,
    lessons_count: 12,
    enrolled_count: 4820,
    instructor: { id: 2, name: "Grace Akello" },
    is_published: true,
    modules: [
      mod(11, 1, "Getting started", [
        "Hello and greetings",
        "The manual alphabet",
        "Fingerspelling your name",
        "Numbers 1–20",
      ]),
      mod(12, 1, "Everyday words", [
        "Family members",
        "Days and time",
        "Colours",
        "Food and drink",
      ]),
      mod(13, 1, "Visual grammar", [
        "Facial expressions",
        "Asking questions",
        "Yes and no",
        "Putting it together",
      ]),
    ],
  },
  {
    id: 2,
    slug: "signing-with-family",
    title: "Signing with Your Family",
    subtitle: "Communicate at home with your Deaf child",
    description:
      "Practical signs for daily routines, emotions, mealtimes, bedtime and play — designed with Ugandan parents of Deaf children.",
    level: "beginner",
    category: "family",
    duration_hours: 6,
    lessons_count: 9,
    enrolled_count: 2140,
    instructor: { id: 2, name: "Grace Akello" },
    is_published: true,
    modules: [
      mod(21, 2, "Daily routines", ["Waking up", "Mealtimes", "Bath and bedtime"]),
      mod(22, 2, "Feelings", ["Happy, sad, angry", "Are you hurt?", "Comforting signs"]),
      mod(23, 2, "Play and learning", ["Games", "Animals", "Storytime"]),
    ],
  },
  {
    id: 3,
    slug: "ugsl-for-healthcare",
    title: "UGSL for Healthcare",
    subtitle: "Patient communication for clinics and hospitals",
    description:
      "Greet patients, ask about symptoms and pain, explain procedures and medication, and know when to request an interpreter.",
    level: "intermediate",
    category: "healthcare",
    duration_hours: 10,
    lessons_count: 9,
    enrolled_count: 1310,
    instructor: { id: 3, name: "Dr. Samuel Okello" },
    is_published: true,
    modules: [
      mod(31, 3, "Reception", [
        "Registering a patient",
        "Waiting and appointments",
        "Consent basics",
      ]),
      mod(32, 3, "Consultation", ["Where does it hurt?", "Pain scale", "Allergies and history"]),
      mod(33, 3, "Treatment", ["Medication timing", "Follow-up visits", "Emergencies"]),
    ],
  },
  {
    id: 4,
    slug: "inclusive-classroom",
    title: "The Inclusive Classroom",
    subtitle: "Signs and strategies for teachers",
    description:
      "Classroom instructions, subject vocabulary and inclusive teaching strategies for Deaf learners in Ugandan schools.",
    level: "intermediate",
    category: "education",
    duration_hours: 7,
    lessons_count: 6,
    enrolled_count: 980,
    instructor: { id: 4, name: "Ruth Namutebi" },
    is_published: true,
    modules: [
      mod(41, 4, "Classroom basics", ["Instructions", "Attendance", "Praise and feedback"]),
      mod(42, 4, "Subjects", ["Maths vocabulary", "Science vocabulary", "Reading together"]),
    ],
  },
  {
    id: 5,
    slug: "customer-service-signing",
    title: "Customer Service Signing",
    subtitle: "Serve Deaf customers with confidence",
    description:
      "Greetings, prices, payments, directions and handling requests — for banks, shops, hotels and transport.",
    level: "beginner",
    category: "business",
    duration_hours: 5,
    lessons_count: 6,
    enrolled_count: 1560,
    instructor: { id: 3, name: "Dr. Samuel Okello" },
    is_published: true,
    modules: [
      mod(51, 5, "Welcome", ["Greeting customers", "How can I help?", "Please wait"]),
      mod(52, 5, "Transactions", ["Prices and shillings", "Mobile money", "Directions"]),
    ],
  },
  {
    id: 6,
    slug: "conversational-ugsl",
    title: "Conversational UGSL",
    subtitle: "From signs to real conversations",
    description:
      "Build fluency through storytelling, role-play and longer dialogues with Deaf community members.",
    level: "advanced",
    category: "foundations",
    duration_hours: 12,
    lessons_count: 6,
    enrolled_count: 640,
    instructor: { id: 2, name: "Grace Akello" },
    is_published: false,
    modules: [
      mod(61, 6, "Storytelling", ["Classifiers", "Role shift", "Telling a story"]),
      mod(62, 6, "Dialogue", ["Small talk", "Opinions", "Deaf culture in Uganda"]),
    ],
  },
];

export const learningPaths: LearningPath[] = [
  {
    id: 1,
    title: "Family Communicator",
    audience: "Parents & caregivers",
    description: "Connect with your Deaf child from day one.",
    course_slugs: ["ugsl-foundations", "signing-with-family"],
  },
  {
    id: 2,
    title: "Healthcare Professional",
    audience: "Nurses, doctors, clinic staff",
    description: "Deliver safe, respectful care to Deaf patients.",
    course_slugs: ["ugsl-foundations", "ugsl-for-healthcare"],
  },
  {
    id: 3,
    title: "Inclusive Educator",
    audience: "Teachers & schools",
    description: "Make your classroom accessible.",
    course_slugs: ["ugsl-foundations", "inclusive-classroom"],
  },
  {
    id: 4,
    title: "Customer-Ready Business",
    audience: "Front-line teams",
    description: "Serve every customer with confidence.",
    course_slugs: ["ugsl-foundations", "customer-service-signing"],
  },
];

export const demoUsers: Record<string, User> = {
  learner: {
    id: 1,
    email: "learner@ugsl.ug",
    first_name: "Shadia",
    last_name: "Nalubega",
    role: "learner",
    is_verified: true,
    onboarded: true,
    date_joined: "2026-08-02",
  },
  instructor: {
    id: 2,
    email: "instructor@ugsl.ug",
    first_name: "Grace",
    last_name: "Akello",
    role: "instructor",
    is_verified: true,
    onboarded: true,
    date_joined: "2025-11-10",
  },
  admin: {
    id: 9,
    email: "admin@ugsl.ug",
    first_name: "Admin",
    last_name: "UGSL",
    role: "admin",
    is_verified: true,
    onboarded: true,
    date_joined: "2025-06-01",
  },
};

export const learnerStats: LearnerStats = {
  streak_days: 12,
  hours_learned: 18.5,
  signs_mastered: 142,
  lessons_completed: 21,
  weekly_activity: [
    { day: "Mon", minutes: 20 },
    { day: "Tue", minutes: 35 },
    { day: "Wed", minutes: 15 },
    { day: "Thu", minutes: 40 },
    { day: "Fri", minutes: 25 },
    { day: "Sat", minutes: 50 },
    { day: "Sun", minutes: 30 },
  ],
};

export const vocab: VocabCard[] = [
  {
    id: 1,
    word: "Hello",
    description: "Flat hand at the forehead, move outward in a small salute.",
    category: "Greetings",
  },
  {
    id: 2,
    word: "Thank you",
    description: "Fingertips at the chin, move forward and down.",
    category: "Greetings",
  },
  {
    id: 3,
    word: "Mother",
    description: "Thumb of an open hand taps the chin twice.",
    category: "Family",
  },
  { id: 4, word: "Water", description: "W-handshape taps the chin.", category: "Food" },
  {
    id: 5,
    word: "Hospital",
    description: "Draw a cross on the upper arm with two fingers.",
    category: "Healthcare",
  },
  {
    id: 6,
    word: "Pain",
    description: "Index fingers point at each other and twist near the body part.",
    category: "Healthcare",
  },
  {
    id: 7,
    word: "Money",
    description: "Back of flat hand taps the open palm twice.",
    category: "Business",
  },
  {
    id: 8,
    word: "Friend",
    description: "Hook index fingers together, then reverse.",
    category: "People",
  },
];

export const exercises: Exercise[] = [
  {
    id: 1,
    type: "multiple_choice",
    prompt: "Which sign is described?",
    cue: "Fingertips touch the chin, then move forward and down.",
    options: ["Please", "Thank you", "Sorry", "Hello"],
    answer: 1,
  },
  {
    id: 2,
    type: "multiple_choice",
    prompt: "A yes/no question in UGSL is usually marked by…",
    cue: "Think about facial grammar.",
    options: ["Furrowed eyebrows", "Raised eyebrows", "Closed eyes", "Shaking the head"],
    answer: 1,
  },
  {
    id: 3,
    type: "matching",
    prompt: "Match each sign description to its meaning.",
    pairs: [
      { sign: "Thumb of open hand taps the chin", meaning: "Mother" },
      { sign: "Back of hand taps open palm", meaning: "Money" },
      { sign: "Cross drawn on the upper arm", meaning: "Hospital" },
      { sign: "Hooked index fingers", meaning: "Friend" },
    ],
  },
  {
    id: 4,
    type: "scenario",
    prompt: "At the clinic",
    context:
      "A Deaf patient arrives at reception and signs PAIN near their stomach with a furrowed brow.",
    options: [
      "Sign: 'Please wait outside.'",
      "Sign: 'Where does it hurt? How much?' and fetch the pain-scale card",
      "Speak loudly and slowly",
      "Write a long paragraph explaining the process",
    ],
    answer: 1,
    feedback:
      "Confirm location and severity using signs and visual tools — never raise your voice.",
  },
  {
    id: 5,
    type: "scenario",
    prompt: "At a mobile-money kiosk",
    context: "A Deaf customer signs MONEY, then points to their phone.",
    options: [
      "Sign: 'Send or withdraw?' and show the amount on a calculator",
      "Ignore and serve the next customer",
      "Ask them to bring a hearing friend",
      "Shout the price",
    ],
    answer: 0,
    feedback: "Combine simple signs with visual supports like a calculator display.",
  },
];

export const studentProgress: StudentProgress[] = [
  {
    id: 1,
    name: "Shadia Nalubega",
    email: "shadia@example.ug",
    course_title: "UGSL Foundations",
    progress_percent: 68,
    last_active: "2026-11-18",
    avg_score: 88,
  },
  {
    id: 2,
    name: "Brian Mugisha",
    email: "brian@example.ug",
    course_title: "UGSL Foundations",
    progress_percent: 34,
    last_active: "2026-11-16",
    avg_score: 74,
  },
  {
    id: 3,
    name: "Esther Achieng",
    email: "esther@example.ug",
    course_title: "Signing with Your Family",
    progress_percent: 91,
    last_active: "2026-11-19",
    avg_score: 95,
  },
  {
    id: 4,
    name: "Moses Kato",
    email: "moses@example.ug",
    course_title: "Signing with Your Family",
    progress_percent: 12,
    last_active: "2026-11-02",
    avg_score: 61,
  },
  {
    id: 5,
    name: "Joan Atim",
    email: "joan@example.ug",
    course_title: "Conversational UGSL",
    progress_percent: 47,
    last_active: "2026-11-17",
    avg_score: 82,
  },
];

export const adminUsers: User[] = [
  demoUsers["learner"]!,
  demoUsers["instructor"]!,
  demoUsers["admin"]!,
  {
    id: 3,
    email: "s.okello@ugsl.ug",
    first_name: "Samuel",
    last_name: "Okello",
    role: "instructor",
    is_verified: true,
    onboarded: true,
    date_joined: "2025-12-01",
  },
  {
    id: 4,
    email: "r.namutebi@ugsl.ug",
    first_name: "Ruth",
    last_name: "Namutebi",
    role: "instructor",
    is_verified: true,
    onboarded: true,
    date_joined: "2026-01-14",
  },
  {
    id: 5,
    email: "brian@example.ug",
    first_name: "Brian",
    last_name: "Mugisha",
    role: "learner",
    is_verified: false,
    onboarded: false,
    date_joined: "2026-11-15",
  },
  {
    id: 6,
    email: "esther@example.ug",
    first_name: "Esther",
    last_name: "Achieng",
    role: "learner",
    is_verified: true,
    onboarded: true,
    date_joined: "2026-09-21",
  },
];

export const adminOverview: AdminOverview = {
  total_users: 11450,
  active_learners: 3870,
  courses: 6,
  completion_rate: 42,
  monthly_signups: [
    { month: "Jun", learners: 620 },
    { month: "Jul", learners: 810 },
    { month: "Aug", learners: 940 },
    { month: "Sep", learners: 1180 },
    { month: "Oct", learners: 1390 },
    { month: "Nov", learners: 1620 },
  ],
  category_split: [
    { category: "Foundations", value: 46 },
    { category: "Family", value: 19 },
    { category: "Healthcare", value: 12 },
    { category: "Education", value: 9 },
    { category: "Business", value: 14 },
  ],
};
