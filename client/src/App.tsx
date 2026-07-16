/** Field Atlas routing: every major learning mode has its own address and escape route. */
import { Route, Switch } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "@/components/ErrorBoundary";
import AppShell from "@/components/AppShell";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ProgressProvider } from "@/contexts/ProgressContext";
import Home from "@/pages/Home";
import Course from "@/pages/Course";
import Lesson from "@/pages/Lesson";
import Progress from "@/pages/Progress";
import Atlas from "@/pages/Atlas";
import Lab from "@/pages/Lab";
import Videos from "@/pages/Videos";
import NotFound from "@/pages/NotFound";

function Router() {
  return (
    <AppShell>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/course" component={Course} />
        <Route path="/lesson/:id" component={Lesson} />
        <Route path="/progress" component={Progress} />
        <Route path="/atlas" component={Atlas} />
        <Route path="/lab" component={Lab} />
        <Route path="/videos" component={Videos} />
        <Route component={NotFound} />
      </Switch>
    </AppShell>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <ProgressProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ProgressProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
