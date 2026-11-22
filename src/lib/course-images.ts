import family from "@/assets/audience-family.jpg";
import healthcare from "@/assets/audience-healthcare.jpg";
import education from "@/assets/audience-education.jpg";
import business from "@/assets/audience-business.jpg";
import foundations from "@/assets/course-foundations.jpg";
import conversation from "@/assets/course-conversation.jpg";

export const audienceImages = { family, healthcare, education, business };

const bySlug: Record<string, string> = {
  "ugsl-foundations": foundations,
  "signing-with-family": family,
  "ugsl-for-healthcare": healthcare,
  "inclusive-classroom": education,
  "customer-service-signing": business,
  "conversational-ugsl": conversation,
};

/** Thumbnail for a course; the Django API's `thumbnail_url` should replace this when available. */
export const courseImage = (slug: string) => bySlug[slug] ?? foundations;
