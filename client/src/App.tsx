import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DocumentProvider } from "@/contexts/DocumentContext";
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import Editor from "@/pages/Editor";
import AuthForm from "@/components/AuthForm";
import Onboarding from "@/components/Onboarding";
import NotFound from "@/pages/not-found";
import { useState } from "react";

function Router() {
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");

  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login">
        <AuthForm mode={authMode} onToggleMode={() => setAuthMode(authMode === "login" ? "signup" : "login")} />
      </Route>
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/editor" component={Editor} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <DocumentProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </DocumentProvider>
    </QueryClientProvider>
  );
}

export default App;
