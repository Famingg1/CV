import { TemplateProps } from "./types";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ModernProfessional({ userData, brandColor = "#8B5CF6", companyLogo }: TemplateProps) {
  return (
    <div className="bg-white dark:bg-card w-full h-full p-12 text-gray-900 dark:text-foreground">
      <div className="grid grid-cols-[1fr_2fr] gap-8 h-full">
        {/* Left Sidebar */}
        <div className="space-y-6" style={{ borderRight: `3px solid ${brandColor}` }}>
          <div className="pr-6">
            {companyLogo && (
              <div className="mb-6">
                <img src={companyLogo} alt="Company logo" className="w-16 h-16 object-contain" />
              </div>
            )}

            <h1 className="text-3xl font-bold mb-2">{userData.fullName}</h1>
            <div className="h-1 w-16 mb-4" style={{ backgroundColor: brandColor }} />

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 opacity-60" />
                <span className="text-gray-700 dark:text-muted-foreground">{userData.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 opacity-60" />
                <span className="text-gray-700 dark:text-muted-foreground">{userData.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 opacity-60" />
                <span className="text-gray-700 dark:text-muted-foreground">{userData.address}</span>
              </div>
            </div>
          </div>

          <div className="pr-6">
            <h2 className="text-lg font-bold mb-3" style={{ color: brandColor }}>SKILLS</h2>
            <div className="flex flex-wrap gap-2">
              {userData.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-xs rounded-full text-white"
                  style={{ backgroundColor: brandColor }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="pr-6">
            <h2 className="text-lg font-bold mb-3" style={{ color: brandColor }}>EDUCATION</h2>
            <div className="space-y-4">
              {userData.education.map((edu, index) => (
                <div key={index}>
                  <h3 className="font-semibold text-sm">{edu.degree}</h3>
                  <p className="text-sm text-gray-600 dark:text-muted-foreground">{edu.institution}</p>
                  <p className="text-xs text-gray-500 dark:text-muted-foreground">{edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-4" style={{ color: brandColor }}>PROFESSIONAL SUMMARY</h2>
            <p className="text-sm leading-relaxed text-gray-700 dark:text-muted-foreground">{userData.summary}</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4" style={{ color: brandColor }}>WORK EXPERIENCE</h2>
            <div className="space-y-6">
              {userData.workExperience.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-base">{exp.position}</h3>
                      <p className="text-sm font-medium text-gray-600 dark:text-muted-foreground">{exp.company}</p>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-muted-foreground whitespace-nowrap">
                      {exp.startDate} - {exp.endDate}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-muted-foreground leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
