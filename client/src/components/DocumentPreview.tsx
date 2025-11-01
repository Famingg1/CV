import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download } from "lucide-react";
import { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  ModernProfessional,
  ClassicElegant,
  TechMinimal,
  CreativeBold,
  CorporateExecutive,
  StartupFresh,
} from "@/components/templates";
import { exportToPDF } from "@/lib/pdf-export";
import { useDocument } from "@/contexts/DocumentContext";

export default function DocumentPreview() {
  const {
    userData,
    documentType,
    setDocumentType,
    template,
    setTemplate,
    brandColor,
    companyLogo,
  } = useDocument();
  const [isExporting, setIsExporting] = useState(false);
  const documentRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handleExportPDF = async () => {
    if (!documentRef.current || !userData) return;

    setIsExporting(true);
    try {
      const filename = `${userData.fullName.replace(/\s+/g, "_")}_${documentType === "cv" ? "CV" : "Motivation_Letter"}.pdf`;
      await exportToPDF(documentRef.current, filename);
      toast({
        title: "Success!",
        description: "Your document has been exported as PDF.",
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "There was an error exporting your document. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
    }
  };

  const renderTemplate = () => {
    if (!userData) return null;

    const templateProps = {
      userData,
      brandColor,
      companyLogo,
    };

    switch (template) {
      case "modern":
        return <ModernProfessional {...templateProps} />;
      case "classic":
        return <ClassicElegant {...templateProps} />;
      case "tech":
        return <TechMinimal {...templateProps} />;
      case "creative":
        return <CreativeBold {...templateProps} />;
      case "corporate":
        return <CorporateExecutive {...templateProps} />;
      case "startup":
        return <StartupFresh {...templateProps} />;
      default:
        return <ModernProfessional {...templateProps} />;
    }
  };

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
              <SelectItem value="creative">Creative Bold</SelectItem>
              <SelectItem value="corporate">Corporate Executive</SelectItem>
              <SelectItem value="startup">Startup Fresh</SelectItem>
            </SelectContent>
          </Select>

          <Button
            data-testid="button-export-pdf"
            onClick={handleExportPDF}
            disabled={isExporting}
          >
            <Download className="w-4 h-4 mr-2" />
            {isExporting ? "Exporting..." : "Export PDF"}
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-muted/30 p-8">
        <Card className="max-w-4xl mx-auto aspect-[1/1.414] shadow-lg overflow-hidden">
          <div ref={documentRef}>
            {renderTemplate()}
          </div>
        </Card>
      </div>
    </div>
  );
}
