import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, MoreVertical, Download, Edit } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface DocumentCardProps {
  id: number;
  type: "cv" | "motivation_letter";
  companyName: string;
  position: string;
  createdAt: string;
  templateName: string;
}

export default function DocumentCard({ 
  id, 
  type, 
  companyName, 
  position, 
  createdAt, 
  templateName 
}: DocumentCardProps) {
  return (
    <Card className="hover-elevate active-elevate-2 transition-all" data-testid={`card-document-${id}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 pb-2">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate">{companyName}</h3>
            <p className="text-sm text-muted-foreground truncate">{position}</p>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="shrink-0" data-testid={`button-menu-${id}`}>
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem data-testid={`menu-edit-${id}`}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem data-testid={`menu-download-${id}`}>
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>

      <CardContent className="space-y-2">
        <div className="flex gap-2">
          <Badge variant={type === "cv" ? "default" : "secondary"}>
            {type === "cv" ? "CV" : "Motivation Letter"}
          </Badge>
          <Badge variant="outline">{templateName}</Badge>
        </div>
      </CardContent>

      <CardFooter className="text-xs text-muted-foreground">
        Created {createdAt}
      </CardFooter>
    </Card>
  );
}
