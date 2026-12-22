export type SocialPlatform = "github" | "linkedin" | "twitter" | "instagram";

export interface Profile {
  readonly fullName: string;
  readonly shortName: string;
  readonly headline: string;
  readonly positioning: string;
  readonly location: string;
  readonly siteUrl: string;
  readonly email: string;
  readonly profileImage: string;
  readonly logoImage: string;
  readonly resumeUrl: string;
}

export interface SocialLink {
  readonly id: string;
  readonly platform: SocialPlatform;
  readonly label: string;
  readonly url: string;
}

export interface NavItem {
  readonly label: string;
  readonly shortLabel: string;
  readonly path: string;
}

export interface EducationItem {
  readonly degree: string;
  readonly institution: string;
  readonly period: string;
}

export interface CompetencyItem {
  readonly category: string;
  readonly items: string;
}

export interface AboutData {
  readonly heading: string;
  readonly intro: string;
  readonly whatIBuild: string;
  readonly background: string;
  readonly education: readonly EducationItem[];
  readonly competencies: readonly CompetencyItem[];
  readonly collaborations: string;
  readonly communityAndLife: string;
  readonly closingNote: string;
}

export interface ExternalLinkItem {
  readonly label: string;
  readonly url: string;
}

export interface ExperienceItem {
  readonly id: string;
  readonly role: string;
  readonly companyName: string;
  readonly logo: string | null;
  readonly logoBg?: string;
  readonly location: string;
  readonly years: string;
  readonly description: string;
  readonly achievements: readonly string[];
  readonly engineeringDecision?: {
    readonly title: string;
    readonly detail: string;
  };
  readonly highlights: readonly ExternalLinkItem[];
}

export interface ContributionLink {
  readonly label: string;
  readonly url: string;
  readonly variant: "primary" | "secondary";
}

export interface ContributionItem {
  readonly id: string;
  readonly repository: string;
  readonly logo: string | null;
  readonly organization: string;
  readonly title: string;
  readonly type: "Collaboration" | "Open Source";
  readonly status: "Active" | "Shipped" | "Merged" | "In Review";
  readonly date: string;
  readonly summary: string;
  readonly architectureHighlight?: string;
  readonly toolsUsed: readonly string[];
  readonly links: readonly ContributionLink[];
}

export interface SkillIconItem {
  readonly id: string;
  readonly name: string;
  readonly image: string;
}

export interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly skills: readonly SkillIconItem[];
}

export interface SkillPillar {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly items: readonly string[];
}

export interface SpecializationCourse {
  readonly id: string;
  readonly name: string;
  readonly url: string;
}

export interface CertificationItem {
  readonly id: string;
  readonly name: string;
  readonly organization: string;
  readonly yearIssued: string;
  readonly url: string;
  readonly courses?: readonly SpecializationCourse[];
}
