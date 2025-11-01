export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  summary: string;
  workExperience: WorkExperience[];
  education: Education[];
  skills: string[];
}

export interface WorkExperience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  location?: string;
}

export interface Education {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  description?: string;
}

export interface TemplateProps {
  userData: UserProfile;
  brandColor?: string;
  companyLogo?: string | null;
}
