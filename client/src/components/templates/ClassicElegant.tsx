import { TemplateProps } from "./types";

export default function ClassicElegant({ userData, brandColor = "#8B5CF6", companyLogo }: TemplateProps) {
  return (
    <div className="bg-white dark:bg-card w-full h-full p-16 text-gray-900 dark:text-foreground">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 pb-6 border-b-2" style={{ borderColor: brandColor }}>
          {companyLogo && (
            <div className="flex justify-center mb-4">
              <img src={companyLogo} alt="Company logo" className="h-12 object-contain" />
            </div>
          )}
          <h1 className="text-4xl font-serif font-bold tracking-wide">{userData.fullName}</h1>
          <div className="flex justify-center gap-6 text-sm text-gray-600 dark:text-muted-foreground">
            <span>{userData.email}</span>
            <span>•</span>
            <span>{userData.phone}</span>
            <span>•</span>
            <span>{userData.address}</span>
          </div>
        </div>

        {/* Professional Summary */}
        <div>
          <h2 className="text-xl font-serif font-bold mb-3 uppercase tracking-wider" style={{ color: brandColor }}>
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed text-gray-700 dark:text-muted-foreground text-justify">
            {userData.summary}
          </p>
        </div>

        {/* Work Experience */}
        <div>
          <h2 className="text-xl font-serif font-bold mb-4 uppercase tracking-wider" style={{ color: brandColor }}>
            Professional Experience
          </h2>
          <div className="space-y-5">
            {userData.workExperience.map((exp, index) => (
              <div key={index} className="pl-4 border-l-2 border-gray-300">
                <div className="flex justify-between mb-2">
                  <div>
                    <h3 className="font-serif font-bold text-base">{exp.position}</h3>
                    <p className="text-sm italic text-gray-600 dark:text-muted-foreground">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-muted-foreground">
                    {exp.startDate} - {exp.endDate}
                  </span>
                </div>
                <p className="text-sm text-gray-700 dark:text-muted-foreground leading-relaxed text-justify">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h2 className="text-xl font-serif font-bold mb-4 uppercase tracking-wider" style={{ color: brandColor }}>
            Education
          </h2>
          <div className="space-y-3">
            {userData.education.map((edu, index) => (
              <div key={index} className="flex justify-between">
                <div>
                  <h3 className="font-serif font-semibold">{edu.degree}</h3>
                  <p className="text-sm text-gray-600 dark:text-muted-foreground">{edu.institution}</p>
                </div>
                <span className="text-sm text-gray-500 dark:text-muted-foreground">
                  {edu.startDate} - {edu.endDate}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h2 className="text-xl font-serif font-bold mb-4 uppercase tracking-wider" style={{ color: brandColor }}>
            Core Competencies
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {userData.skills.map((skill, index) => (
              <div key={index} className="text-sm text-gray-700 dark:text-muted-foreground">
                • {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
