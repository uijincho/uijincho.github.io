export interface ExperienceTag {
  label: string;
  href: string;
  /** Opens in a new tab and shows the external-link arrow. */
  external?: boolean;
}

export interface ExperienceItem {
  role: string;
  org: string;
  /** "FEB 2026" style — matches the existing date display convention (uppercase mono). */
  start: string;
  /** "PRESENT" or an end date in the same style as `start`. */
  end: string;
  /** Hyperlinked pills revealed on hover/focus. TODO: swap placeholder `href`s for real destinations. */
  tags?: ExperienceTag[];
}

/** Experience entries shown on the About page, most recent first. */
export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Undergrad Researcher",
    org: "Brown University — Freilich Lab",
    start: "Jun 2026",
    end: "PRESENT",
    tags: [
      { label: "Salton Sea CNN", href: "/projects/salton-sea-cnn" },
      { label: "Freilich lab", href: "https://mara-freilich.github.io/", external: true },
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "GoDaddy",
    start: "Jun 2026",
    end: "Jul 2026",
    tags: [
      { label: "Intern Hackathon Project", href: "/projects/goignite" }
    ],
  },
  {
    role: "Hackathon Director",
    org: "Hack@Brown",
    start: "Mar 2026",
    end: "PRESENT",
    tags: [
      { label: "2027", href: "https://hackatbrown.org/", external: true },
      { label: "2026", href: "https://2026.hackatbrown.org/", external: true },
    ],
  },
  {
    role: "Data Analyst",
    org: "Brown Daily Herald",
    start: "Jan 2026",
    end: "May 2026",
    tags: [
      { label: "Spring 2026 Poll", href: "https://www.browndailyherald.com/article/student-safety-divorce-and-ai-the-heralds-spring-2026-poll-20260413", external: true },
      { label: "Popular Courses @ Brown", href: "https://www.browndailyherald.com/article/a-look-into-the-most-popular-courses-at-brown-20260424", external: true },
    ],
  },
];
