// Site-wide constants. Every value marked PLACEHOLDER must be replaced before launch (see README.md).
export const site = {
  name: "OpenMind",
  tagline: "Technical problem-solving studio",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://openmind.example", // PLACEHOLDER
  email: "dept.openmind@gmail.com",
  country: "Worldwide",
} as const;

export const nav = {
  services: [
    { label: "AI / ML", href: "/services#ai-ml" },
    { label: "Data Science & Analytics", href: "/services#data" },
    { label: "Web Development", href: "/services#web" },
    { label: "DevOps", href: "/services#devops" },
  ],
  links: [
    { label: "Case Studies", href: "/case-studies" },
    { label: "Engineering Proof", href: "/engineering-proof" },
    { label: "About", href: "/about" },
  ],
} as const;
