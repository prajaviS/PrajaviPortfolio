export interface ArchLayer {
  label: string;
  note?: string;
}

export interface Project {
  id: string;
  index: string;
  name: string;
  kind: string;
  accent: string;
  overview: string;
  problem: string;
  features: string[];
  stack: string[];
  architecture: ArchLayer[];
  sideLayers?: ArchLayer[];
  contribution: string;
  /** Optional. Buttons render only when a link is provided. */
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    id: "paynexus",
    index: "01",
    name: "PayNexus",
    kind: "Enterprise Payment Gateway · Backend",
    accent: "#7c9cff",
    overview:
      "A secure payment gateway backend supporting wallet-based payments, merchant onboarding, transaction history and JWT authentication, built with a layered architecture.",
    problem:
      "Moving money reliably: no duplicate charges on retries, consistent refunds and fast responses under load.",
    features: [
      "Idempotent payment APIs",
      "Refund workflows",
      "Redis caching and rate limiting",
      "Wallet-based payments and merchant onboarding",
      "Transaction history with JWT authentication",
    ],
    stack: ["Node.js", "Express.js", "PostgreSQL", "Prisma", "Redis", "JWT", "Swagger"],
    architecture: [
      { label: "API routes", note: "Express + Swagger docs" },
      { label: "Services", note: "payments, refunds, wallets" },
      { label: "Data access", note: "Prisma" },
      { label: "PostgreSQL" },
    ],
    sideLayers: [
      { label: "JWT auth" },
      { label: "Redis", note: "cache + rate limiting" },
    ],
    contribution: "Designed and built solo, end to end.",
  },
  {
    id: "myread",
    index: "02",
    name: "MyRead.com",
    kind: "BookStore Web Application · Full stack",
    accent: "#5ee0c1",
    overview:
      "A full-stack book marketplace with search, a genre catalog, cart management and secure checkout, with an integrated payment gateway.",
    problem:
      "Helping readers find books quickly and buy them through a smooth, trustworthy checkout.",
    features: [
      "Search and genre catalog",
      "Cart management",
      "Secure checkout",
      "Integrated payment gateway",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js"],
    architecture: [
      { label: "Browser UI", note: "HTML · CSS · JavaScript" },
      { label: "Express server", note: "search, catalog, cart" },
      { label: "Checkout", note: "payment gateway" },
    ],
    contribution: "Designed and built solo, front to back.",
  },
  {
    id: "weather",
    index: "03",
    name: "Weather Forecast App",
    kind: "Native Android Application · Mobile",
    accent: "#ffb86b",
    overview:
      "A native Android app that fetches real-time OpenWeatherMap data and shows temperature, humidity and forecasts, with location-based weather detection.",
    problem:
      "Giving people instant, location-aware weather without having to search for a city.",
    features: [
      "Real-time temperature, humidity and forecasts",
      "Location-based weather detection",
      "Material Design interface",
    ],
    stack: ["Kotlin", "Android SDK", "Retrofit", "REST APIs", "JSON Parsing", "Material Design"],
    architecture: [
      { label: "Material UI", note: "Android SDK" },
      { label: "Retrofit", note: "API calls + JSON parsing" },
      { label: "OpenWeatherMap API" },
    ],
    sideLayers: [{ label: "Android Location APIs" }],
    contribution: "Designed and built solo.",
  },
];
