import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import emptyImage from "@assets/generated_images/Empty_state_friendly_illustration_d2d0a8d0.png";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({ 
  title = "No documents yet",
  description = "Create your first AI-powered CV or motivation letter to get started",
  actionLabel = "Create Document",
  onAction 
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <img 
        src={emptyImage} 
        alt="Empty state" 
        className="w-64 h-64 mb-6 opacity-80"
      />
      <h3 className="text-2xl font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground max-w-md mb-6">{description}</p>
      <Button onClick={onAction} data-testid="button-empty-action">
        <Plus className="w-4 h-4 mr-2" />
        {actionLabel}
      </Button>
    </div>
  );
}
