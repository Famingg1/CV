import { createContext, useContext, useState, ReactNode } from "react";
import { UserProfile } from "@/components/templates";

interface DocumentContextType {
  userData: UserProfile | null;
  setUserData: (data: UserProfile) => void;
  vacancyText: string;
  setVacancyText: (text: string) => void;
  brandColor: string;
  setBrandColor: (color: string) => void;
  companyLogo: string | null;
  setCompanyLogo: (logo: string | null) => void;
  template: string;
  setTemplate: (template: string) => void;
  documentType: "cv" | "letter";
  setDocumentType: (type: "cv" | "letter") => void;
}

const DocumentContext = createContext<DocumentContextType | undefined>(undefined);

const defaultUserData: UserProfile = {
  fullName: "John Doe",
  email: "john.doe@example.com",
  phone: "+1 (555) 123-4567",
  address: "San Francisco, CA",
  summary: "Experienced software engineer with 8+ years in full-stack development. Proven track record of building scalable applications and leading cross-functional teams. Passionate about creating elegant solutions to complex problems.",
  workExperience: [
    {
      company: "Tech Corp Inc.",
      position: "Senior Software Engineer",
      startDate: "2020",
      endDate: "Present",
      description: "Led development of microservices architecture serving 10M+ users. Implemented CI/CD pipelines reducing deployment time by 60%. Mentored team of 5 junior engineers.",
      location: "San Francisco, CA"
    },
    {
      company: "StartupXYZ",
      position: "Full Stack Developer",
      startDate: "2017",
      endDate: "2020",
      description: "Built core features for SaaS platform from scratch. Designed and implemented RESTful APIs. Collaborated with product team on feature planning.",
      location: "Remote"
    }
  ],
  education: [
    {
      institution: "University of California",
      degree: "Bachelor of Science in Computer Science",
      fieldOfStudy: "Computer Science",
      startDate: "2013",
      endDate: "2017"
    }
  ],
  skills: ["React", "TypeScript", "Node.js", "Python", "AWS", "Docker", "PostgreSQL", "GraphQL"]
};

export function DocumentProvider({ children }: { children: ReactNode }) {
  const [userData, setUserData] = useState<UserProfile | null>(defaultUserData);
  const [vacancyText, setVacancyText] = useState("");
  const [brandColor, setBrandColor] = useState("#8B5CF6");
  const [companyLogo, setCompanyLogo] = useState<string | null>(null);
  const [template, setTemplate] = useState("modern");
  const [documentType, setDocumentType] = useState<"cv" | "letter">("cv");

  return (
    <DocumentContext.Provider
      value={{
        userData,
        setUserData,
        vacancyText,
        setVacancyText,
        brandColor,
        setBrandColor,
        companyLogo,
        setCompanyLogo,
        template,
        setTemplate,
        documentType,
        setDocumentType,
      }}
    >
      {children}
    </DocumentContext.Provider>
  );
}

export function useDocument() {
  const context = useContext(DocumentContext);
  if (context === undefined) {
    throw new Error("useDocument must be used within a DocumentProvider");
  }
  return context;
}
