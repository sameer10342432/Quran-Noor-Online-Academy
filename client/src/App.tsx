import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "./lib/protected-route";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Courses from "@/pages/Courses";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Teachers from "@/pages/Teachers";
import StudentLogin from "@/pages/StudentLogin";
import Scheduling from "@/pages/Scheduling";
import BlogIndex from "@/pages/BlogIndex";
import BlogPost from "@/pages/BlogPost";
import City from "@/pages/City";
import AuthPage from "@/pages/auth-page";

// Admin
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminInquiries from "@/pages/admin/AdminInquiries";
import AdminBlogs from "@/pages/admin/AdminBlogs";
import AdminCities from "@/pages/admin/AdminCities";
import AdminStudents from "@/pages/admin/AdminStudents";
import AdminSchedule from "@/pages/admin/AdminSchedule";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/courses" component={Courses} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/teachers" component={Teachers} />
      <Route path="/student-login" component={StudentLogin} />
      <Route path="/schedule" component={Scheduling} />
      <Route path="/blog" component={BlogIndex} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/city/:slug" component={City} />

      {/* Auth */}
      <Route path="/auth" component={AuthPage} />

      {/* Admin Routes (Protected) */}
      <ProtectedRoute path="/admin" component={AdminDashboard} />
      <ProtectedRoute path="/admin/inquiries" component={AdminInquiries} />
      <ProtectedRoute path="/admin/blogs" component={AdminBlogs} />
      <ProtectedRoute path="/admin/cities" component={AdminCities} />
      <ProtectedRoute path="/admin/students" component={AdminStudents} />
      <ProtectedRoute path="/admin/schedule" component={AdminSchedule} />

      {/* Fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
          <WhatsAppFloat />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
