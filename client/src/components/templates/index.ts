export { default as ModernProfessional } from "./ModernProfessional";
export { default as ClassicElegant } from "./ClassicElegant";
export { default as TechMinimal } from "./TechMinimal";
export { default as CreativeBold } from "./CreativeBold";
export { default as CorporateExecutive } from "./CorporateExecutive";
export { default as StartupFresh } from "./StartupFresh";

export type { TemplateProps, UserProfile, WorkExperience, Education } from "./types";

export const TEMPLATES = {
  modern: "ModernProfessional",
  classic: "ClassicElegant",
  tech: "TechMinimal",
  creative: "CreativeBold",
  corporate: "CorporateExecutive",
  startup: "StartupFresh",
} as const;

export type TemplateType = keyof typeof TEMPLATES;
