import type { Database } from "./database.types";

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Transaction = Database["public"]["Tables"]["transactions"]["Row"];

export type TemplateId = "modern" | "corporate" | "minimal" | "creative";
export type ResumeTemplate = TemplateId;

export type LanguageLevel =
  | "Basico (A1)"
  | "Basico (A2)"
  | "Intermediario (B1)"
  | "Intermediario (B2)"
  | "Avancado (C1)"
  | "Fluente (C2)"
  | "Nativo";

export type PersonalInfo = {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  summary: string;
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string;
  current: boolean;
  description: string;
  bullets: string[];
};

export type EducationItem = {
  id: string;
  institution: string;
  degree: string;
  field: string;
  start: string;
  end: string;
};

export type SkillGroup = {
  id: string;
  category: string;
  items: string[];
};

export type LanguageItem = {
  id: string;
  language: string;
  level: LanguageLevel | string;
};

export type CertificationItem = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
};

export type ATSAnalysis = {
  keywords_found: string[];
  keywords_missing: string[];
  gaps_by_section: Record<string, string[]>;
};

export type ResumeContent = {
  personal: PersonalInfo;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  languages: LanguageItem[];
  certifications: CertificationItem[];
  ats_analysis: ATSAnalysis;
};

type ResumeRow = Database["public"]["Tables"]["resumes"]["Row"];

export type Resume = Omit<ResumeRow, "content" | "template_id"> & {
  content: ResumeContent;
  template_id: TemplateId;
};

export type CareerFitLevel = "alto" | "medio" | "desenvolvimento";

export interface CareerRecommendation {
  title: string;
  fit: CareerFitLevel;
  fit_score: number;
  why_fits: string[];
  missing: string[];
  next_step: string;
  area: string;
}

export interface CareerAnalysis {
  summary: string;
  recommendations: CareerRecommendation[];
  strongest_skills: string[];
  profile_level: string;
}
