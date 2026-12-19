import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { courseBySlug, courses, programmeBySlug, programmes } from "@/content/site";
import CourseGuide from "./CourseGuide";
import ProgrammeDetail from "./ProgrammeDetail";

export function generateStaticParams() {
  return [...courses.map((c) => ({ slug: c.slug })), ...programmes.map((p) => ({ slug: p.slug }))];
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const slug = (await params).slug;
  const item = courseBySlug[slug] ?? programmeBySlug[slug];
  if (!item) return {};
  return { title: { absolute: item.title.replace("SuccessMentorix", "Success Mentorix") }, description: item.desc, alternates: { canonical: `/courses/${slug}` } };
}

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const slug = (await params).slug;
  if (courseBySlug[slug]) return <CourseGuide course={courseBySlug[slug]} />;
  if (programmeBySlug[slug]) return <ProgrammeDetail p={programmeBySlug[slug]} />;
  notFound();
}
