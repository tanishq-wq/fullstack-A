import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/hooks/use-auth";
import { TaskProvider } from "@/hooks/use-tasks";
import { ProtectedRoute } from "@/lib/protected-route";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import AuthPage from "@/pages/auth-page";
import Dashboard from "@/pages/dashboard";
import TasksPage from "@/pages/tasks";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/login" component={AuthPage} />
      <Route path="/register">
        <Redirect to="/login" />
      </Route>
      
      <Route path="/dashboard">
        <ProtectedRoute 
          path="/dashboard" 
          component={() => (
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          )} 
        />
      </Route>
      
      <Route path="/dashboard/tasks">
        <ProtectedRoute 
          path="/dashboard/tasks" 
          component={() => (
            <DashboardLayout>
              <TasksPage />
            </DashboardLayout>
          )} 
        />
      </Route>

      <Route path="/">
        <Redirect to="/dashboard" />
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TaskProvider>
          <Router />
          <Toaster />
        </TaskProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
