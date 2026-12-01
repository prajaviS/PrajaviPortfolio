export const profile = {
  name: "Prajavi Sharma",
  firstName: "Prajavi",
  location: "Bengaluru, India",
  role: "Software Application Engineer",
  company: "Flipkart",
  since: "June 2024",
  headline: "I build across the stack, from pixels to payments.",
  intro:
    "Software engineer shipping to 58M+ users at Flipkart. I work across mobile, web and backend — from Android internals to Node.js payment APIs.",
  email: "sharma.prajavi1117@gmail.com",
  linkedin: "https://www.linkedin.com/in/prajavis",
  github: "https://github.com/prajavis",
  leetcode: "https://leetcode.com/u/Prajavi_S/",
  resume: "/Prajavi_Sharma_Resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const education = {
  school: "SRM Institute of Science and Technology",
  degree: "B.Tech in Computer Science",
  period: "Sep 2020 – May 2024",
  place: "Delhi NCR",
  coursework: [
    "Data Structures",
    "Algorithms Analysis",
    "Database Management",
    "Software Methodology",
    "Artificial Intelligence",
    "Internet Technology",
    "Systems Programming",
    "Computer Architecture",
  ],
};

export const stats = [
  { value: 58, suffix: "M+", label: "users on the Flipkart Android app" },
  { value: 500, suffix: "ms", label: "faster cold start" },
  { value: 500, suffix: "KB", label: "smaller APK" },
  { value: 500, suffix: "+", label: "DSA problems solved" },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Projects" },
  { id: "engineering", label: "Engineering" },
  { id: "contact", label: "Contact" },
];
