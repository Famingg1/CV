import { Card } from "@/components/ui/card";
import { Sparkles, MessageSquare, Download, Palette, Zap, Shield } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    description: "Smart algorithms analyze job postings and create perfectly tailored documents that highlight your relevant experience.",
  },
  {
    icon: MessageSquare,
    title: "Conversational Editing",
    description: "Chat with AI to refine your documents. Just say what you want to change, and watch it update in real-time.",
  },
  {
    icon: Palette,
    title: "Brand Customization",
    description: "Apply company colors and logos to your documents for a personalized, professional touch that shows attention to detail.",
  },
  {
    icon: Download,
    title: "PDF Export",
    description: "Download high-quality PDFs ready to submit. Perfect formatting guaranteed, every time.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Generate a complete, tailored CV or motivation letter in under 10 seconds. No more hours of writing and formatting.",
  },
  {
    icon: Shield,
    title: "ATS Optimized",
    description: "All templates are designed to pass Applicant Tracking Systems, ensuring your resume gets seen by recruiters.",
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Everything You Need to Land Your Dream Job
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to make job applications effortless
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-6 space-y-4" data-testid={`card-feature-${index}`}>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
