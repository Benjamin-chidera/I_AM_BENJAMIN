import profilePhoto from "../assets/profile.jpg";
import dbLogo from "../assets/db.png";
import type { NavItem, Profile, SocialLink } from "../types/portfolio";

export const PROFILE: Profile = {
  fullName: "Benjamin Benjamin Chidera",
  shortName: "Benjamin Chidera",
  headline: "Software & AI Engineer",
  positioning:
    "Shipping production agentic AI systems, stateful LangGraph workflows, and reliable full-stack infrastructure.",
  location: "Glasgow, United Kingdom",
  siteUrl: "https://discoverbenix.com",
  email: "discoverbenix@gmail.com",
  profileImage: profilePhoto,
  logoImage: dbLogo,
  resumeUrl:
    "https://drive.google.com/file/d/1S3Bapt6noMTs4eOIq1N41-te6jJ6s6oe/view?usp=sharing",
};

export const SOCIALS: readonly SocialLink[] = [
  {
    id: "github",
    platform: "github",
    label: "GitHub",
    url: "https://github.com/Benjamin-chidera",
  },
  {
    id: "linkedin",
    platform: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/benjamin-chidera",
  },
  {
    id: "twitter",
    platform: "twitter",
    label: "X (Twitter)",
    url: "https://x.com/DiscoverBenix",
  },
  {
    id: "instagram",
    platform: "instagram",
    label: "Instagram",
    url: "https://instagram.com/benjamin_c.dev",
  },
];

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "About", shortLabel: "About", path: "/about" },
  {
    label: "Open Source & Contributions",
    shortLabel: "Contributions",
    path: "/contributions",
  },
  { label: "Experience", shortLabel: "Experience", path: "/experience" },
  { label: "Skills", shortLabel: "Skills", path: "/skills" },
  {
    label: "Certifications",
    shortLabel: "Certifications",
    path: "/certifications",
  },
  { label: "Contact", shortLabel: "Contact", path: "/contact" },
];
