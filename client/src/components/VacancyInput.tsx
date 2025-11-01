import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, Palette } from "lucide-react";

export default function VacancyInput() {
  const [vacancy, setVacancy] = useState("");
  const [brandColor, setBrandColor] = useState("#8B5CF6");
  const [companyLogo, setCompanyLogo] = useState<string | null>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCompanyLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
      console.log("Logo uploaded:", file.name);
    }
  };

  const handleDetectColor = () => {
    console.log("Detecting company colors...");
  };

  return (
    <Card className="p-6 space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Job Details</h3>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="vacancy">Job Vacancy Text</Label>
            <Textarea
              id="vacancy"
              placeholder="Paste the job description here..."
              className="min-h-32 resize-none"
              value={vacancy}
              onChange={(e) => setVacancy(e.target.value)}
              data-testid="input-vacancy"
            />
            <p className="text-xs text-muted-foreground">
              {vacancy.length} characters
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="logo">Company Logo</Label>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => document.getElementById('logo-upload')?.click()}
                  data-testid="button-upload-logo"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Logo
                </Button>
                <input
                  id="logo-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleLogoUpload}
                />
                {companyLogo && (
                  <div className="w-12 h-12 border rounded-lg overflow-hidden shrink-0">
                    <img src={companyLogo} alt="Company logo" className="w-full h-full object-contain" />
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="color">Brand Color</Label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Input
                    id="color"
                    type="text"
                    value={brandColor}
                    onChange={(e) => setBrandColor(e.target.value)}
                    placeholder="#8B5CF6"
                    data-testid="input-brand-color"
                  />
                  <input
                    type="color"
                    value={brandColor}
                    onChange={(e) => setBrandColor(e.target.value)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 cursor-pointer rounded border"
                  />
                </div>
              </div>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full"
            onClick={handleDetectColor}
            data-testid="button-detect-color"
          >
            <Palette className="w-4 h-4 mr-2" />
            Auto-detect Company Colors
          </Button>
        </div>
      </div>
    </Card>
  );
}
