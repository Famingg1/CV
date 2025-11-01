import { TemplateProps } from "./types";

export default function CorporateExecutive({ userData, brandColor = "#8B5CF6", companyLogo }: TemplateProps) {
  return (
    <div className="bg-white dark:bg-card w-full h-full text-gray-900 dark:text-foreground">
      {/* Header Bar */}
      <div className="h-3" style={{ backgroundColor: brandColor }} />

      <div className="p-16 space-y-8">
        {/* Header */}
        <div className="flex justify-between items-start pb-6 border-b-2 border-gray-200">
          <div>
            <h1 className="text-5xl font-bold mb-3 tracking-tight">{userData.fullName}</h1>
            <div className="grid grid-cols-3 gap-6 text-sm text-gray-600 dark:text-muted-foreground max-w-2xl">
              <div>
                <div className="font-semibold text-gray-400 text-xs uppercase tracking-wider mb-1">Email</div>
                <div>{userData.email}</div>
              </div>
              <div>
                <div className="font-semibold text-gray-400 text-xs uppercase tracking-wider mb-1">Phone</div>
                <div>{userData.phone}</div>
              </div>
              <div>
                <div className="font-semibold text-gray-400 text-xs uppercase tracking-wider mb-1">Location</div>
                <div>{userData.address}</div>
              </div>
            </div>
          </div>
          {companyLogo && (
            <div className="w-24 h-24 flex items-center justify-center border rounded-lg p-2">
              <img src={companyLogo} alt="Company logo" className="max-w-full max-h-full object-contain" />
            </div>
          )}
        </div>

        {/* Executive Summary */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-3 pb-2 border-b" style={{ color: brandColor }}>
            Executive Summary
          </h2>
          <p className="text-sm leading-loose text-gray-700 dark:text-muted-foreground">
            {userData.summary}
          </p>
        </div>

        {/* Professional Experience */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-4 pb-2 border-b" style={{ color: brandColor }}>
            Professional Experience
          </h2>
          <div className="space-y-6">
            {userData.workExperience.map((exp, index) => (
              <div key={index}>
                <div className="flex justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-lg">{exp.position}</h3>
                    <p className="text-sm font-semibold text-gray-600 dark:text-muted-foreground">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium" style={{ color: brandColor }}>
                      {exp.startDate} - {exp.endDate}
                    </div>
                    {exp.location && (
                      <div className="text-sm text-gray-500 dark:text-muted-foreground">{exp.location}</div>
                    )}
                  </div>
                </div>
                <p className="text-sm text-gray-700 dark:text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Skills */}
        <div className="grid grid-cols-2 gap-8">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4 pb-2 border-b" style={{ color: brandColor }}>
              Education
            </h2>
            <div className="space-y-4">
              {userData.education.map((edu, index) => (
                <div key={index}>
                  <h3 className="font-bold">{edu.degree}</h3>
                  <p className="text-sm text-gray-600 dark:text-muted-foreground">{edu.institution}</p>
                  <p className="text-sm text-gray-500 dark:text-muted-foreground">
                    {edu.startDate} - {edu.endDate}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4 pb-2 border-b" style={{ color: brandColor }}>
              Core Competencies
            </h2>
            <div className="grid grid-cols-2 gap-y-2 text-sm">
              {userData.skills.map((skill, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: brandColor }} />
                  <span className="text-gray-700 dark:text-muted-foreground">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="h-2" style={{ backgroundColor: brandColor }} />
    </div>
  );
}
