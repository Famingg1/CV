import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AppSidebar from "@/components/AppSidebar";
import DocumentCard from "@/components/DocumentCard";
import EmptyState from "@/components/EmptyState";
import { Plus, Search } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [hasDocuments] = useState(true);

  const style = {
    "--sidebar-width": "16rem",
  };

  const mockDocuments = [
    {
      id: 1,
      type: "cv" as const,
      companyName: "Google Inc.",
      position: "Senior Software Engineer",
      createdAt: "2 days ago",
      templateName: "Modern Professional",
    },
    {
      id: 2,
      type: "motivation_letter" as const,
      companyName: "Microsoft",
      position: "Product Manager",
      createdAt: "1 week ago",
      templateName: "Classic Elegant",
    },
    {
      id: 3,
      type: "cv" as const,
      companyName: "Amazon",
      position: "Frontend Developer",
      createdAt: "2 weeks ago",
      templateName: "Tech Minimal",
    },
  ];

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between gap-4 p-4 border-b bg-card">
            <div className="flex items-center gap-2">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <h1 className="text-xl font-bold text-foreground">My Documents</h1>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative w-64 hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search documents..." className="pl-9" data-testid="input-search" />
              </div>
              <Button data-testid="button-new-document" onClick={() => setLocation("/editor")}>
                <Plus className="w-4 h-4 mr-2" />
                New Document
              </Button>
            </div>
          </header>

          <main className="flex-1 overflow-auto p-6">
            {hasDocuments ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockDocuments.map((doc) => (
                  <DocumentCard key={doc.id} {...doc} />
                ))}
              </div>
            ) : (
              <EmptyState />
            )}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
