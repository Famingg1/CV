import { TemplateProps } from "./types";
import { Mail, Phone, MapPin } from "lucide-react";

export default function CreativeBold({ userData, brandColor = "#8B5CF6", companyLogo }: TemplateProps) {
  return (
    <div className="bg-white dark:bg-card w-full h-full text-gray-900 dark:text-foreground relative overflow-hidden">
      {/* Colorful Background Pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ backgroundColor: brandColor }} />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-10" style={{ backgroundColor: brandColor }} />

      <div className="relative p-12 space-y-6">
        {/* Header */}
        <div className="flex items-start gap-8">
          <div className="flex-1">
            <div className="inline-block px-6 py-8 rounded-2xl mb-4" style={{ backgroundColor: `${brandColor}15` }}>
              <h1 className="text-5xl font-black mb-2" style={{ color: brandColor }}>{userData.fullName}</h1>
              {companyLogo && (
                <img src={companyLogo} alt="Company logo" className="h-8 object-contain mt-3" />
              )}
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: brandColor }}>
                  <Mail className="w-4 h-4 text-white" />
                </div>
                <span>{userData.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: brandColor }}>
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <span>{userData.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: brandColor }}>
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <span>{userData.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="rounded-2xl p-6" style={{ backgroundColor: `${brandColor}08` }}>
          <h2 className="text-2xl font-black mb-3" style={{ color: brandColor }}>ABOUT ME</h2>
          <p className="text-sm leading-relaxed text-gray-700 dark:text-muted-foreground">{userData.summary}</p>
        </div>

        {/* Experience */}
        <div>
          <h2 className="text-2xl font-black mb-4" style={{ color: brandColor }}>EXPERIENCE</h2>
          <div className="space-y-4">
            {userData.workExperience.map((exp, index) => (
              <div key={index} className="relative pl-6 border-l-4" style={{ borderColor: brandColor }}>
                <div className="absolute -left-2 top-2 w-4 h-4 rounded-full" style={{ backgroundColor: brandColor }} />
                <div className="flex justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-base">{exp.position}</h3>
                    <p className="text-sm font-semibold" style={{ color: brandColor }}>{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-muted-foreground">
                    {exp.startDate} - {exp.endDate}
                  </span>
                </div>
                <p className="text-sm text-gray-700 dark:text-muted-foreground">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills & Education Grid */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h2 className="text-2xl font-black mb-4" style={{ color: brandColor }}>SKILLS</h2>
            <div className="flex flex-wrap gap-2">
              {userData.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-lg text-sm font-bold text-white"
                  style={{ backgroundColor: brandColor }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-black mb-4" style={{ color: brandColor }}>EDUCATION</h2>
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
        </div>
      </div>
    </div>
  );
}
