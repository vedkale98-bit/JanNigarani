import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { ShieldCheck, LogIn } from 'lucide-react';
import {
  loadProjects,
  saveProjects,
  resetProjectsStorage,
} from './data/projectsData';
import { loadDemoSession, saveDemoSession } from './utils/authDemo';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailsPage } from './pages/ProjectDetailsPage';
import { MoneyTrackerPage } from './pages/MoneyTrackerPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { RtiInfoPage } from './pages/RtiInfoPage';
import { AdminDemoPage } from './pages/AdminDemoPage';
import { LoginPage } from './pages/LoginPage';
import { PeopleLoginPage } from './pages/PeopleLoginPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { RegisterPage } from './pages/RegisterPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AdminAccessPrompt({ session }) {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-emerald-400 mb-4">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-bold text-navy-900">
          Admin Demo Sign-In Required
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {session
            ? `You are currently signed in as ${session.name} (Citizen). Switch to the Demo Admin account to add or edit road projects.`
            : 'Please sign in with the Demo Admin account to access the Admin Demo Panel.'}
        </p>
        <Link
          to="/login/admin"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition"
        >
          <LogIn className="h-4 w-4 text-emerald-400" />
          Go to Admin Login
        </Link>
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold text-navy-900">Page Not Found</h1>
      <p className="mt-2 text-sm text-slate-600">
        The page you are looking for does not exist in this JanNigrani prototype.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
      >
        Return Home
      </Link>
    </div>
  );
}

export default function App() {
  const [projects, setProjects] = useState(() => loadProjects());
  const [session, setSession] = useState(() => loadDemoSession());

  useEffect(() => {
    saveProjects(projects);
  }, [projects]);

  const handleLogin = (nextSession) => {
    setSession(nextSession);
    saveDemoSession(nextSession);
  };

  const handleLogout = () => {
    setSession(null);
    saveDemoSession(null);
  };

  const handleAddProject = (newProject) => {
    setProjects((prev) => [newProject, ...prev]);
  };

  const handleUpdateProject = (updatedProject) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === updatedProject.id ? updatedProject : p))
    );
  };

  const handleResetProjects = () => {
    const initial = resetProjectsStorage();
    setProjects(initial);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-slate-50">
        <Navbar session={session} onLogout={handleLogout} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage projects={projects} />} />
            <Route path="/dashboard" element={<DashboardPage projects={projects} />} />
            <Route path="/projects" element={<ProjectsPage projects={projects} />} />
            <Route path="/projects/:id" element={<ProjectDetailsPage projects={projects} />} />
            <Route path="/money-tracker" element={<MoneyTrackerPage projects={projects} />} />
            <Route
              path="/feedback"
              element={<FeedbackPage projects={projects} session={session} />}
            />
            <Route path="/rti-info" element={<RtiInfoPage />} />
            <Route
              path="/login"
              element={
                <LoginPage
                  session={session}
                  onLogout={handleLogout}
                />
              }
            />
            <Route
              path="/login/people"
              element={<PeopleLoginPage onLogin={handleLogin} />}
            />
            <Route
              path="/login/admin"
              element={<AdminLoginPage onLogin={handleLogin} />}
            />
            <Route
              path="/register"
              element={<RegisterPage onLogin={handleLogin} />}
            />
            <Route
              path="/admin"
              element={
                session?.role === 'admin' ? (
                  <AdminDemoPage
                    projects={projects}
                    onAddProject={handleAddProject}
                    onUpdateProject={handleUpdateProject}
                    onResetProjects={handleResetProjects}
                  />
                ) : (
                  <AdminAccessPrompt session={session} />
                )
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
