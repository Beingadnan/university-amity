"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * Shows its children only while an offer is running. The server renders it as running (pages are
 * built ahead of time); in the browser it hides itself once `endsAt` has passed, so an expired offer
 * is never shown to a student even if nobody rebuilds the site. Shows `fallback` after the end.
 */
export default function Offer({ endsAt, children, fallback = null }: { endsAt: string; children: React.ReactNode; fallback?: React.ReactNode }) {
  // An empty endsAt means the offer has no end date: always shown.
  const end = endsAt ? Date.parse(endsAt) : Infinity;
  const running = useSyncExternalStore(noop, () => Date.now() < end, () => true);
  return <>{running ? children : fallback}</>;
}
