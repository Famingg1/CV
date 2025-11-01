import { TemplateProps } from "./types";

export default function TechMinimal({ userData, brandColor = "#8B5CF6", companyLogo }: TemplateProps) {
  return (
    <div className="bg-white dark:bg-card w-full h-full p-12 text-gray-900 dark:text-foreground">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between pb-6 border-b">
          <div>
            <h1 className="text-5xl font-bold mb-2" style={{ color: brandColor }}>{userData.fullName}</h1>
            <div className="flex gap-4 text-sm text-gray-600 dark:text-muted-foreground mt-2">
              <span>{userData.email}</span>
              <span className="text-gray-400">|</span>
              <span>{userData.phone}</span>
              <span className="text-gray-400">|</span>
              <span>{userData.address}</span>
            </div>
          </div>
          {companyLogo && (
            <img src={companyLogo} alt="Company logo" className="w-16 h-16 object-contain" />
          )}
        </div>

        {/* Summary */}
        <div className="py-4">
          <p className="text-sm leading-relaxed text-gray-700 dark:text-muted-foreground">
            {userData.summary}
          </p>
        </div>

        {/* Experience */}
        <div>
          <h2 className="text-xs font-bold mb-4 uppercase tracking-widest" style={{ color: brandColor }}>
            Experience
          </h2>
          <div className="space-y-6">
            {userData.workExperience.map((exp, index) => (
              <div key={index} className="grid grid-cols-[200px_1fr] gap-6">
                <div className="text-sm text-gray-500 dark:text-muted-foreground">
                  <div>{exp.startDate} - {exp.endDate}</div>
                  {exp.location && <div className="mt-1">{exp.location}</div>}
                </div>
                <div>
                  <h3 className="font-bold text-base mb-1">{exp.position}</h3>
                  <p className="text-sm font-medium mb-2" style={{ color: brandColor }}>{exp.company}</p>
                  <p className="text-sm text-gray-700 dark:text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h2 className="text-xs font-bold mb-4 uppercase tracking-widest" style={{ color: brandColor }}>
            Education
          </h2>
          <div className="space-y-4">
            {userData.education.map((edu, index) => (
              <div key={index} className="grid grid-cols-[200px_1fr] gap-6">
                <div className="text-sm text-gray-500 dark:text-muted-foreground">
                  {edu.startDate} - {edu.endDate}
                </div>
                <div>
                  <h3 className="font-bold text-base">{edu.degree}</h3>
                  <p className="text-sm" style={{ color: brandColor }}>{edu.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h2 className="text-xs font-bold mb-4 uppercase tracking-widest" style={{ color: brandColor }}>
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {userData.skills.map((skill, index) => (
              <span
                key={index}
                className="px-4 py-1.5 text-sm border"
                style={{ borderColor: brandColor, color: brandColor }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
