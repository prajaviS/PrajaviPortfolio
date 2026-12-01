export type ExperienceTag = "Mobile" | "Web" | "Release" | "Reliability";

export interface ExperienceItem {
  id: string;
  title: string;
  tag: ExperienceTag;
  summary: string;
  details: string[];
  outcome?: string;
  tech: string[];
  demo?: "dynamic-icon";
}

export const experience: ExperienceItem[] = [
  {
    id: "performance",
    title: "Cold start & APK size optimization",
    tag: "Mobile",
    summary:
      "Made the Flipkart Android app start faster and ship smaller, then verified it in production.",
    details: [
      "Worked on the Flipkart Android app serving 58 million+ users.",
      "Applied Kotlin, Android performance optimization and Baseline Profiling.",
      "Observed post-release metrics to ensure stability and zero regressions.",
    ],
    outcome: "500ms faster cold start · 500KB smaller APK",
    tech: ["Kotlin", "Baseline Profiling", "Android performance"],
  },
  {
    id: "vitals",
    title: "App Vitals & real-time monitoring",
    tag: "Reliability",
    summary:
      "Improved App Vitals and built a live dashboard to watch the app during peak traffic.",
    details: [
      "Optimized cold starts and page load times to improve App Vitals.",
      "Built a real-time New Relic dashboard for Big Billion Days tracking crashes, alerts and delays.",
    ],
    outcome: "High availability during peak traffic",
    tech: ["New Relic", "App Vitals"],
  },
  {
    id: "dynamic-icon",
    title: "Dynamic App Icon",
    tag: "Mobile",
    summary:
      "Icons that change for festivals or sales and revert automatically, with no app update.",
    details: [
      "Built with Kotlin and the Android SDK using activity-alias and PackageManager APIs.",
      "Supports automatic reversion after the campaign ends.",
    ],
    outcome: "Icon changes without requiring an app update",
    tech: ["Kotlin", "Android SDK", "activity-alias", "PackageManager"],
    demo: "dynamic-icon",
  },
  {
    id: "release",
    title: "End-to-end release management",
    tag: "Release",
    summary:
      "Owned the pipeline from release build to the Google Play Store.",
    details: [
      "Built release builds and ran sanity checks.",
      "Signed and uploaded builds to the Google Play Store.",
    ],
    outcome: "Smooth, on-time production deployments",
    tech: ["Release builds", "Sanity checks", "Google Play"],
  },
  {
    id: "upgrades",
    title: "AGP & R8 upgrades",
    tag: "Release",
    summary:
      "Drove critical build-tooling upgrades and owned the AGP 9 upgrade.",
    details: [
      "Drove Android Gradle Plugin upgrades and the R8 compiler migration.",
      "Resolved compatibility issues and updated build configurations.",
    ],
    outcome: "Build stability across the codebase",
    tech: ["AGP 9", "R8", "Build configuration"],
  },
  {
    id: "android15",
    title: "Android 15 migration",
    tag: "Mobile",
    summary:
      "Led the migration to Android 15 for the production app.",
    details: [
      "Researched breaking changes through API compatibility analysis.",
      "Implemented the upgrades in Kotlin and ensured smooth integration.",
    ],
    outcome: "Smooth integration without regressions",
    tech: ["Android SDK", "Kotlin"],
  },
  {
    id: "oncall",
    title: "On-call production support",
    tag: "Reliability",
    summary:
      "Diagnosed and resolved front-end issues in production, working across teams.",
    details: [
      "Used debugging, crash analysis and logging tools.",
      "Collaborated cross-team to keep the user experience reliable.",
    ],
    outcome: "A reliable user experience",
    tech: ["Crash analysis", "Logging", "Debugging"],
  },
  {
    id: "checkout",
    title: "Cart Checkout revamp",
    tag: "Web",
    summary:
      "Revamped the Cart Checkout page with UI and layout improvements.",
    details: [
      "Built with Flipkart Atlas Console using HTML and CSS.",
      "Used front-end debugging to refine the experience.",
    ],
    outcome: "A better checkout user experience",
    tech: ["HTML", "CSS", "Atlas Console"],
  },
];
