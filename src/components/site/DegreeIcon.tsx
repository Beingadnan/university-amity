import type { ReactNode } from "react";
import type { DegreeKey } from "@/content/site";

/** Degree and fact icons. Paths follow Lucide (ISC licence), drawn inline so no library is added. */
export type IconKey = DegreeKey | "uni" | "level" | "elig";
const ICONS: Record<IconKey, ReactNode> = {
  mba: <><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /><path d="M22 13a18 18 0 0 1-20 0" /><path d="M12 12h.01" /></>,
  mca: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M2 20h20" /><path d="m10 8-2 2 2 2" /><path d="m14 8 2 2-2 2" /></>,
  mcom: <><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M8 17v-3" /><path d="M13 17V9" /><path d="M18 17V5" /></>,
  ma: <><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></>,
  bba: <><path d="M2 3h20" /><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" /><path d="m7 21 5-5 5 5" /><path d="M8 11l3-3 2 2 3-3" /></>,
  bca: <><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /><path d="m14.5 4-5 16" /></>,
  bcom: <><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8" /><path d="M16 14v4" /><path d="M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M8 18h.01M12 18h.01" /></>,
  ba: <><path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" /></>,
  uni: <><path d="M3 22h18" /><path d="M6 18v-7M10 18v-7M14 18v-7M18 18v-7" /><path d="m12 2 8 5H4z" /></>,
  level: <><path d="m12 2 10 5-10 5L2 7z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" /></>,
  elig: <><path d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="10" /></>,
};
export default function DegreeIcon({ k, size = 24 }: { k: IconKey; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[k]}</svg>;
}
