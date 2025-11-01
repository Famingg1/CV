import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AppSidebar from "@/components/AppSidebar";
import VacancyInput from "@/components/VacancyInput";
import ChatInterface from "@/components/ChatInterface";
import DocumentPreview from "@/components/DocumentPreview";

export default function Editor() {
  const style = {
    "--sidebar-width": "16rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1">
          <header className="flex items-center gap-4 p-4 border-b bg-card">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <h1 className="text-xl font-bold text-foreground">Document Editor</h1>
          </header>

          <main className="flex-1 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
              <div className="flex flex-col border-r overflow-hidden">
                <Tabs defaultValue="input" className="flex flex-col h-full">
                  <div className="border-b px-4">
                    <TabsList className="w-full justify-start">
                      <TabsTrigger value="input" data-testid="tab-input">Job Input</TabsTrigger>
                      <TabsTrigger value="chat" data-testid="tab-chat">AI Chat</TabsTrigger>
                    </TabsList>
                  </div>

                  <TabsContent value="input" className="flex-1 overflow-auto p-6 mt-0">
                    <VacancyInput />
                  </TabsContent>

                  <TabsContent value="chat" className="flex-1 overflow-hidden p-6 mt-0">
                    <ChatInterface />
                  </TabsContent>
                </Tabs>
              </div>

              <div className="flex flex-col overflow-hidden bg-muted/30">
                <DocumentPreview />
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
