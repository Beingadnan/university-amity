"use client";
import { useSyncExternalStore } from "react";

/** Up to three universities picked for comparison, kept in localStorage and shared across components. */
const KEY = "sm_compare";
const EVENT = "sm-compare-change";
export const COMPARE_MAX = 3;

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").slice(0, COMPARE_MAX) : [];
  } catch {
    return [];
  }
}

let cache: string[] = [];
let cacheRaw = "";
function snapshot(): string[] {
  let raw = "";
  try {
    raw = localStorage.getItem(KEY) || "";
  } catch {}
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    cache = read();
  }
  return cache;
}
const empty: string[] = [];

function write(list: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, COMPARE_MAX)));
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useCompare() {
  const list = useSyncExternalStore(subscribe, snapshot, () => empty);
  return {
    list,
    has: (slug: string) => list.includes(slug),
    toggle: (slug: string) => write(list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug].slice(-COMPARE_MAX)),
    remove: (slug: string) => write(list.filter((s) => s !== slug)),
    clear: () => write([]),
  };
}
