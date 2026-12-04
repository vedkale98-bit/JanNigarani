import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { ShieldCheck, LogIn, RefreshCw } from 'lucide-react';
import { apiRequest } from './utils/api';
import { loadSession, saveSession, verifySession } from './utils/auth';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailsPage } from './pages/ProjectDetailsPage';
import { MoneyTrackerPage } from './pages/MoneyTrackerPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { RtiInfoPage } from './pages/RtiInfoPage';
import { AdminPage } from './pages/AdminPage';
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
          Department Administrator Access Required
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {session
            ? `You are currently signed in as ${session.name} (Citizen). Sign in with an authorized Administrator account to manage road projects and citizen observations.`
            : 'Please sign in with an authorized Administrator account to access the Department Admin Portal.'}
        </p>
        <Link
          to="/login/admin"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition"
        >
          <LogIn className="h-4 w-4 text-emerald-400" />
          Go to Admin Sign In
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
        The requested route could not be found on the JanNigrani transparency portal.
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
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [session, setSession] = useState(() => loadSession());

  const fetchProjects = useCallback(async () => {
    setLoadingProjects(true);
    setLoadError('');
    try {
      const data = await apiRequest('/api/projects');
      setProjects(data.projects || []);
    } catch (err) {
      setLoadError(err.message || 'Unable to connect to the JanNigrani server.');
    } finally {
      setLoadingProjects(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    apiRequest('/api/projects')
      .then((data) => {
        if (active) setProjects(data.projects || []);
      })
      .catch((err) => {
        if (active) setLoadError(err.message || 'Unable to connect to the JanNigrani server.');
      })
      .finally(() => {
        if (active) setLoadingProjects(false);
      });

    verifySession().then((verified) => {
      if (!active) return;
      if (verified !== null) {
        setSession(verified);
      } else if (!loadSession()) {
        setSession(null);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const handleLogin = (nextSession) => {
    setSession(nextSession);
    saveSession(nextSession);
  };

  const handleLogout = () => {
    setSession(null);
    saveSession(null);
  };

  const handleAddProject = async (payload) => {
    const data = await apiRequest('/api/projects', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    setProjects((prev) => [data.project, ...prev]);
    return data.project;
  };

  const handleUpdateProject = async (id, payload) => {
    const data = await apiRequest(`/api/projects/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
    setProjects((prev) => prev.map((p) => (p.id === id ? data.project : p)));
    return data.project;
  };

  const handleDeleteProject = async (id) => {
    await apiRequest(`/api/projects/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const handleAddPhoto = async (id, photoPayload) => {
    const data = await apiRequest(`/api/projects/${encodeURIComponent(id)}/photos`, {
      method: 'POST',
      body: JSON.stringify(photoPayload),
    });
    setProjects((prev) => prev.map((p) => (p.id === id ? data.project : p)));
    return data.project;
  };

  const handleRestoreDefaults = async () => {
    const data = await apiRequest('/api/projects/restore-defaults', {
      method: 'POST',
    });
    setProjects(data.projects || []);
    return data.projects || [];
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-slate-50">
        <Navbar session={session} onLogout={handleLogout} />
        <main className="flex-1">
          {loadError ? (
            <div className="mx-auto max-w-xl px-4 py-20 text-center">
              <div className="rounded-2xl border border-rose-200 bg-white p-8 shadow-sm">
                <h2 className="text-lg font-bold text-navy-900">
                  Service Connection Error
                </h2>
                <p className="mt-2 text-sm text-rose-700">{loadError}</p>
                <button
                  type="button"
                  onClick={fetchProjects}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" />
                  Retry Connection
                </button>
              </div>
            </div>
          ) : loadingProjects && projects.length === 0 ? (
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
              <div className="animate-pulse space-y-6">
                <div className="h-44 rounded-2xl bg-slate-200" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="h-28 rounded-2xl bg-slate-200" />
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="h-80 rounded-2xl bg-slate-200" />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <Routes>
              <Route path="/" element={<HomePage projects={projects} />} />
              <Route path="/dashboard" element={<DashboardPage projects={projects} />} />
              <Route path="/projects" element={<ProjectsPage projects={projects} />} />
              <Route
                path="/projects/:id"
                element={<ProjectDetailsPage projects={projects} />}
              />
              <Route
                path="/money-tracker"
                element={<MoneyTrackerPage projects={projects} />}
              />
              <Route
                path="/feedback"
                element={<FeedbackPage projects={projects} session={session} />}
              />
              <Route path="/rti-info" element={<RtiInfoPage />} />
              <Route
                path="/login"
                element={<LoginPage session={session} onLogout={handleLogout} />}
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
                    <AdminPage
                      projects={projects}
                      session={session}
                      onAddProject={handleAddProject}
                      onUpdateProject={handleUpdateProject}
                      onDeleteProject={handleDeleteProject}
                      onAddPhoto={handleAddPhoto}
                      onRestoreDefaults={handleRestoreDefaults}
                    />
                  ) : (
                    <AdminAccessPrompt session={session} />
                  )
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          )}
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
