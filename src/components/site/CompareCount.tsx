"use client";
import { useCompare } from "./compareStore";

export default function CompareCount() {
  const { list } = useCompare();
  if (!list.length) return null;
  return <span className="sm-count num" aria-label={`${list.length} selected`}>{list.length}</span>;
}
