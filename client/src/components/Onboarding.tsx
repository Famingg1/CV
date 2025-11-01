import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Upload, CheckCircle2, Sparkles } from "lucide-react";
import { useLocation } from "wouter";

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [cvFile, setCvFile] = useState<File | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCvFile(file);
      console.log("CV uploaded:", file.name);
      setTimeout(() => setStep(2), 1000);
    }
  };

  const handleComplete = () => {
    console.log("Onboarding completed");
    setStep(3);
  };

  const progress = (step / 2) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-purple-50/30 dark:to-purple-950/10 p-4">
      <Card className="w-full max-w-2xl p-8">
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Welcome to MotivAI</h2>
            </div>
            <Progress value={progress} className="h-2" />
            <p className="text-sm text-muted-foreground mt-2">Step {step} of 2</p>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold text-foreground">Upload Your Existing CV</h3>
                <p className="text-muted-foreground">
                  We'll extract your information and create your profile automatically
                </p>
              </div>

              <div
                className="border-2 border-dashed border-border rounded-lg p-12 text-center space-y-4 hover:border-primary/50 transition-colors cursor-pointer"
                onClick={() => document.getElementById('cv-upload')?.click()}
                data-testid="dropzone-cv"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Upload className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="text-foreground font-medium">Drop your CV here or click to browse</p>
                  <p className="text-sm text-muted-foreground mt-1">Supports PDF and DOCX (max 10MB)</p>
                </div>
                <input
                  id="cv-upload"
                  type="file"
                  accept=".pdf,.docx"
                  className="hidden"
                  onChange={handleFileUpload}
                />
              </div>

              {cvFile && (
                <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-foreground">{cvFile.name} uploaded successfully</span>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto" />
                <h3 className="text-xl font-semibold text-foreground">CV Extracted Successfully!</h3>
                <p className="text-muted-foreground">
                  We've processed your CV and extracted your profile information
                </p>
              </div>

              <div className="bg-muted rounded-lg p-6 space-y-4">
                <h4 className="font-semibold text-foreground">Extracted Information:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Work Experience:</span>
                    <span className="text-foreground font-medium">3 positions</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Education:</span>
                    <span className="text-foreground font-medium">2 degrees</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Skills:</span>
                    <span className="text-foreground font-medium">12 skills</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1" data-testid="button-back">
                  Back
                </Button>
                <Button onClick={handleComplete} className="flex-1" data-testid="button-complete">
                  Complete Setup
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center space-y-6 py-8">
              <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-12 h-12 text-green-500" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">You're All Set!</h3>
                <p className="text-muted-foreground">
                  Let's start creating your first AI-powered document
                </p>
              </div>
              <Button data-testid="button-get-started" onClick={() => setLocation("/dashboard")}>
                Get Started
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
