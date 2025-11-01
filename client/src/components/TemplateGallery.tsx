import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import modernTemplate from "@assets/generated_images/Modern_Professional_CV_template_35bcfa46.png";
import classicTemplate from "@assets/generated_images/Classic_Elegant_CV_template_5754010f.png";
import techTemplate from "@assets/generated_images/Tech_Minimal_CV_template_75acfba5.png";

const templates = [
  {
    id: 1,
    name: "Modern Professional",
    description: "Clean two-column design perfect for corporate roles",
    image: modernTemplate,
    popular: true,
  },
  {
    id: 2,
    name: "Classic Elegant",
    description: "Traditional layout for formal industries",
    image: classicTemplate,
    popular: false,
  },
  {
    id: 3,
    name: "Tech Minimal",
    description: "Contemporary design for tech professionals",
    image: techTemplate,
    popular: true,
  },
  {
    id: 4,
    name: "Creative Bold",
    description: "Eye-catching design for creative industries",
    image: modernTemplate, // Will be replaced with actual image
    popular: false,
  },
  {
    id: 5,
    name: "Corporate Executive",
    description: "Premium layout for senior-level positions",
    image: classicTemplate, // Will be replaced with actual image
    popular: true,
  },
  {
    id: 6,
    name: "Startup Fresh",
    description: "Modern, dynamic design for startup culture",
    image: techTemplate, // Will be replaced with actual image
    popular: false,
  },
];

export default function TemplateGallery() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Choose Your Perfect Template
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional, ATS-friendly templates designed to make you stand out
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <Card 
              key={template.id} 
              className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-200"
              data-testid={`card-template-${template.id}`}
            >
              <div className="aspect-[3/4] overflow-hidden bg-muted">
                <img 
                  src={template.image} 
                  alt={template.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg text-foreground">{template.name}</h3>
                  {template.popular && (
                    <Badge variant="secondary" className="gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Popular
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{template.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
