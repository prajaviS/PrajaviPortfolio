import { profile } from "./profile";

export const dsa = {
  solved: 500,
  rating: 1500,
  contestNote: "Top 41% in Weekly Contests",
  link: profile.leetcode as string,
};

export const production = [
  { title: "Release management", text: "Build, sanity check, sign and upload to Google Play." },
  { title: "On-call support", text: "Crash analysis, logging and cross-team debugging." },
  { title: "Android 15 migration", text: "API compatibility analysis with zero regressions." },
  { title: "AGP 9 and R8", text: "Build upgrades with stable builds across the codebase." },
  { title: "Performance", text: "500ms faster cold start and 500KB smaller APK." },
  { title: "Monitoring", text: "Real-time New Relic dashboard for peak traffic." },
];

export interface OpenSourceItem {
  name: string;
  /** Optional link. The link button renders only when provided. */
  link?: string;
}

export const openSource: OpenSourceItem[] = [
  { name: "Hacktoberfest" },
  { name: "GirlScript Summer of Code" },
];

export const workshops = [
  "AI workshop · GDSC, Bengaluru",
  "Aerospike Developer Event · Bengaluru",
  "Android Jetpack Compose · Google Ananta, Bengaluru",
];

export interface Certification {
  name: string;
  issuer: string;
  /** Optional link. */
  link?: string;
}

export const certifications: Certification[] = [
  { name: "Programming with JavaScript", issuer: "Meta" },
  { name: "Introduction to Frontend and Mobile Development", issuer: "Meta" },
  { name: "Programming Fundamentals in Kotlin", issuer: "Meta" },
];
