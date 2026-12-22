export interface ExperienceType {
  id: string;
  company: string;
  role: string;
  workplaceType: string;
  duration: string;
  logo: string;
  bullets: string[];
  darkLogoTile?: boolean;
}

export const experienceData: ExperienceType[] = [
  {
    id: "1",
    company: "Color Papers India Pvt. Ltd.",
    role: "Data Analyst Intern",
    workplaceType: "Hybrid",
    duration: "May 2026 – June 2026",
    logo: "/images/logos/color-papers-india.webp",
    bullets: [
      "Analyzed sales and customer data using SQL and Excel to identify trends and support business decisions.",
      "Developed Power BI dashboards for key sales and customer metrics, and presented insights to management.",
    ],
  },
  {
    id: "2",
    company: "DJSCE Trinity",
    role: "Volunteer Leadership Team Member",
    workplaceType: "Mumbai, India",
    duration: "2025",
    logo: "/images/logos/djsce-trinity.webp",
    darkLogoTile: true,
    bullets: [
      "Led volunteer teams across security, operations, and event management for the college's annual festivals, handling task allocation and on-ground execution.",
      "Coordinated with multiple teams and resolved operational issues during live events.",
    ],
  },
];
