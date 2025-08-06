import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/theme-Provider";

// Routes
import DashboardLayout from "@/pages/layouts/DashboardLayout";
import LoginPage from "@/pages/dashboard/Login";
import ProjectsPage from "@/pages/dashboard/ProjectsPage";
import DashboardHome from "@/pages/dashboard/DashboardHome";
import TeamsPage from "@/pages/dashboard/TeamPage";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Router>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="team" element={<TeamsPage />} />
            <Route path="projects" element={<ProjectsPage />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
