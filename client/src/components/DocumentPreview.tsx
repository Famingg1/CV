import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, FileText } from "lucide-react";
import { useState } from "react";

export default function DocumentPreview() {
  const [documentType, setDocumentType] = useState("cv");
  const [template, setTemplate] = useState("modern");

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between gap-4 p-4 border-b bg-card">
        <Tabs value={documentType} onValueChange={setDocumentType}>
          <TabsList>
            <TabsTrigger value="cv" data-testid="tab-cv">CV</TabsTrigger>
            <TabsTrigger value="letter" data-testid="tab-letter">Motivation Letter</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-2">
          <Select value={template} onValueChange={setTemplate}>
            <SelectTrigger className="w-48" data-testid="select-template">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="modern">Modern Professional</SelectItem>
              <SelectItem value="classic">Classic Elegant</SelectItem>
              <SelectItem value="tech">Tech Minimal</SelectItem>
            </SelectContent>
          </Select>

          <Button data-testid="button-export-pdf">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-muted/30 p-8">
        <Card className="max-w-4xl mx-auto aspect-[1/1.414] bg-white dark:bg-card p-12 shadow-lg">
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-foreground">John Doe</h1>
                <p className="text-lg text-gray-600 dark:text-muted-foreground">Senior Software Engineer</p>
              </div>
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <FileText className="w-10 h-10 text-primary" />
              </div>
            </div>

            <div className="space-y-1 text-sm text-gray-700 dark:text-muted-foreground">
              <p>john.doe@example.com</p>
              <p>+1 (555) 123-4567</p>
              <p>San Francisco, CA</p>
            </div>

            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-foreground mb-3">Professional Summary</h2>
              <p className="text-sm text-gray-700 dark:text-muted-foreground leading-relaxed">
                Experienced software engineer with 8+ years in full-stack development. 
                Proven track record of building scalable applications and leading cross-functional teams.
              </p>
            </div>

            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-foreground mb-3">Experience</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-foreground">Senior Software Engineer</h3>
                      <p className="text-sm text-gray-600 dark:text-muted-foreground">Tech Corp Inc.</p>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-muted-foreground">2020 - Present</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-muted-foreground mt-2">
                    Led development of microservices architecture serving 10M+ users.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-foreground mb-3">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {["React", "TypeScript", "Node.js", "Python", "AWS"].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
