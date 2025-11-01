import { TemplateProps } from "./types";
import { Mail, Phone, MapPin, Star } from "lucide-react";

export default function StartupFresh({ userData, brandColor = "#8B5CF6", companyLogo }: TemplateProps) {
  return (
    <div className="bg-gradient-to-br from-white to-gray-50 dark:from-card dark:to-card/80 w-full h-full p-12 text-gray-900 dark:text-foreground">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="relative">
          <div className="absolute -left-4 -top-4 w-32 h-32 rounded-full opacity-20 blur-2xl" style={{ backgroundColor: brandColor }} />
          <div className="relative bg-white dark:bg-card rounded-3xl p-8 shadow-lg border">
            <div className="flex justify-between items-start">
              <div>
                <div className="inline-flex items-center gap-3 mb-3">
                  <h1 className="text-4xl font-black" style={{ color: brandColor }}>{userData.fullName}</h1>
                  {companyLogo && (
                    <img src={companyLogo} alt="Company logo" className="w-12 h-12 object-contain" />
                  )}
                </div>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-muted rounded-full">
                    <Mail className="w-3.5 h-3.5" style={{ color: brandColor }} />
                    <span>{userData.email}</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-muted rounded-full">
                    <Phone className="w-3.5 h-3.5" style={{ color: brandColor }} />
                    <span>{userData.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-muted rounded-full">
                    <MapPin className="w-3.5 h-3.5" style={{ color: brandColor }} />
                    <span>{userData.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-md border">
          <div className="flex items-center gap-2 mb-3">
            <Star className="w-5 h-5" style={{ color: brandColor }} />
            <h2 className="text-lg font-bold">About</h2>
          </div>
          <p className="text-sm leading-relaxed text-gray-700 dark:text-muted-foreground">{userData.summary}</p>
        </div>

        {/* Experience */}
        <div className="space-y-4">
          <h2 className="text-2xl font-black flex items-center gap-2">
            <span style={{ color: brandColor }}>●</span> Experience
          </h2>
          {userData.workExperience.map((exp, index) => (
            <div key={index} className="bg-white dark:bg-card rounded-2xl p-6 shadow-md border hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-lg">{exp.position}</h3>
                  <p className="text-sm font-semibold" style={{ color: brandColor }}>{exp.company}</p>
                </div>
                <span className="px-3 py-1 text-xs rounded-full text-white" style={{ backgroundColor: brandColor }}>
                  {exp.startDate} - {exp.endDate}
                </span>
              </div>
              <p className="text-sm text-gray-700 dark:text-muted-foreground leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>

        {/* Education & Skills */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-md border">
            <h2 className="text-xl font-black flex items-center gap-2 mb-4">
              <span style={{ color: brandColor }}>●</span> Education
            </h2>
            <div className="space-y-3">
              {userData.education.map((edu, index) => (
                <div key={index}>
                  <h3 className="font-bold text-sm">{edu.degree}</h3>
                  <p className="text-sm text-gray-600 dark:text-muted-foreground">{edu.institution}</p>
                  <p className="text-xs text-gray-500 dark:text-muted-foreground">{edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-md border">
            <h2 className="text-xl font-black flex items-center gap-2 mb-4">
              <span style={{ color: brandColor }}>●</span> Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {userData.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold border-2"
                  style={{ borderColor: brandColor, color: brandColor }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
