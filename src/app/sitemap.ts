import type { MetadataRoute } from "next";
import { cities, compares, courses, programmes, SITE, universities } from "@/content/site";
import { posts } from "@/content/site/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE.feesCheckedOn);
  const u = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "weekly") => ({ url: `${SITE.url}${path}`, lastModified, changeFrequency, priority });
  return [
    u("/", 1),
    u("/universities", 0.9),
    u("/courses", 0.9),
    u("/compare", 0.7),
    u("/find-programs", 0.6),
    u("/cgpa-to-percentage-calculator", 0.5),
    u("/top-universities", 0.8),
    ...courses.map((x) => u(`/top-universities/${x.slug}`, 0.8)),
    u("/scholarship", 0.6),
    u("/roi-calculator", 0.5),
    u("/college-predictor", 0.6),
    u("/faqs", 0.5, "monthly"),
    u("/question-answer", 0.5, "monthly"),
    ...universities.map((x) => u(`/universities/${x.slug}`, 0.9)),
    ...courses.map((x) => u(`/courses/${x.slug}`, 0.9)),
    ...programmes.map((x) => u(`/courses/${x.slug}`, 0.8)),
    ...compares.map((x) => u(`/compare/${x.slug}`, 0.7)),
    ...cities.map((x) => u(`/online-degrees/${x.slug}`, 0.6)),
    u("/blogs", 0.6),
    ...posts.map((x) => u(`/blogs/${x.slug}`, 0.6, "monthly")),
    u("/career-counselling", 0.6, "monthly"),
    u("/about", 0.4, "monthly"),
    u("/contact", 0.4, "monthly"),
    u("/collaborate", 0.3, "monthly"),
    u("/disclaimer", 0.2, "yearly"),
    u("/privacy", 0.2, "yearly"),
    u("/terms", 0.2, "yearly"),
    u("/refund", 0.2, "yearly"),
    u("/sitemap", 0.2, "monthly"),
  ];
}
