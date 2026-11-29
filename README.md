# Ugandan Sign Language Academy

Build the UGSL (Ugandan Sign Language) Learning Platform application frontend according to the attached master specification (UGSL — Ugandan Sign Language Learning Platform (pasted).md).

Approach: React frontend + Django REST Contract — build the application frontend against the external Django API.

Key requirements from the specification:
1. Technology stack: React, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query, React Router, React Hook Form, Zod, and Lucide icons. Modular architecture organized by features.
2. Brand identity: Deep purple (#5936A5), soft lavender (#EDE6F8), warm ivory (#FAF9F7), dark charcoal (#24212B), and muted grey (#77727F). Typography: Manrope or Inter. Premium SaaS / EdTech feel with high accessibility standards for the Deaf and hearing communities.
3. Public website: Navigation, Hero ("Learn to Sign. Connect Beyond Words."), why learning sign language matters, featured learning paths, how it works, platform features, audience benefits (families, healthcare, educators, businesses), sample testimonials, pricing preview, FAQs, and registration CTAs.
4. Authentication & onboarding: Sign up, login, forgot password, email verification, and onboarding questionnaire (reason for learning, experience level, goals like family, healthcare, education, customer service).
5. Learner dashboard: Welcome banner, continue learning card, learning stats (streak, hours, signs mastered), learning paths, and recommended modules.
6. Course catalogue & lesson player: Course detail pages, structured lesson player with video demonstration container, visual cues, captions/transcripts, slow-motion / replay controls, and lesson progress.
7. Interactive practice & assessment: Vocabulary review, multiple choice, matching exercises, and realistic communication scenarios.
8. Instructor portal: Course management, curriculum overview, and student progress tracking.
9. Administration portal: Overview dashboard, user management, course catalog management, and platform analytics.
10. Centralized API client & Django REST contract: Clean, typed API service layer with structured mock/demo data for immediate interactive use, accompanied by complete Django REST Framework integration documentation (endpoints, request/response schemas, PostgreSQL models, and serializers) so it can plug seamlessly into an external Django API.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/bf33af23-096b-4344-8fdb-296f476c500d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
