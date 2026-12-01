export type Layer = "Languages" | "UI" | "Logic" | "Data" | "Tooling";

export interface Skill {
  name: string;
  layer: Layer;
  /** Where it was used, drawn from the resume. */
  usedIn: string[];
}

export const layers: { id: Layer; blurb: string }[] = [
  { id: "Languages", blurb: "How I think in code" },
  { id: "UI", blurb: "What people see and touch" },
  { id: "Logic", blurb: "Where behaviour lives" },
  { id: "Data", blurb: "Where truth is stored" },
  { id: "Tooling", blurb: "How it ships and stays healthy" },
];

export const skills: Skill[] = [
  { name: "Kotlin", layer: "Languages", usedIn: ["Flipkart", "Weather App"] },
  { name: "JavaScript", layer: "Languages", usedIn: ["MyRead.com"] },
  { name: "Java", layer: "Languages", usedIn: [] },
  { name: "C++", layer: "Languages", usedIn: [] },
  { name: "Python", layer: "Languages", usedIn: [] },
  { name: "SQL", layer: "Languages", usedIn: [] },

  { name: "Android SDK", layer: "UI", usedIn: ["Flipkart", "Weather App"] },
  { name: "Jetpack Compose", layer: "UI", usedIn: [] },
  { name: "Material Design", layer: "UI", usedIn: ["Weather App"] },
  { name: "React", layer: "UI", usedIn: [] },
  { name: "HTML", layer: "UI", usedIn: ["MyRead.com", "Flipkart checkout"] },
  { name: "CSS", layer: "UI", usedIn: ["MyRead.com", "Flipkart checkout"] },

  { name: "Node.js", layer: "Logic", usedIn: ["PayNexus", "MyRead.com"] },
  { name: "Express.js", layer: "Logic", usedIn: ["PayNexus", "MyRead.com"] },
  { name: "MVVM", layer: "Logic", usedIn: [] },
  { name: "MVI", layer: "Logic", usedIn: [] },
  { name: "Clean Architecture", layer: "Logic", usedIn: [] },
  { name: "Kotlin Coroutines", layer: "Logic", usedIn: [] },
  { name: "Kotlin Flow", layer: "Logic", usedIn: [] },
  { name: "KMP", layer: "Logic", usedIn: [] },
  { name: "REST APIs", layer: "Logic", usedIn: ["Weather App"] },
  { name: "Retrofit", layer: "Logic", usedIn: ["Weather App"] },

  { name: "PostgreSQL", layer: "Data", usedIn: ["PayNexus"] },
  { name: "Redis", layer: "Data", usedIn: ["PayNexus"] },
  { name: "Prisma", layer: "Data", usedIn: ["PayNexus"] },
  { name: "MongoDB", layer: "Data", usedIn: [] },

  { name: "Git", layer: "Tooling", usedIn: [] },
  { name: "GitHub", layer: "Tooling", usedIn: [] },
  { name: "Jenkins", layer: "Tooling", usedIn: [] },
  { name: "New Relic", layer: "Tooling", usedIn: ["Flipkart"] },
  { name: "Android Studio", layer: "Tooling", usedIn: [] },
  { name: "Android Profiler", layer: "Tooling", usedIn: [] },
  { name: "Google Cloud Platform", layer: "Tooling", usedIn: [] },
];

export const usageKeys = [
  "Flipkart",
  "Flipkart checkout",
  "PayNexus",
  "MyRead.com",
  "Weather App",
] as const;
