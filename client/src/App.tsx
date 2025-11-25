import { Route, Routes, Navigate, Outlet } from "react-router-dom";
import Auth from "./auth/Auth";
import MainPage from "./pages/mainPages/mainPage";
import Dashboard from "./pages/mainPages/component/Dashboard";
import Scrapper from "./pages/mainPages/component/Scrapper";
import Stng from "./pages/mainPages/component/Stng";
import ScraperErrorPage from "./pages/errorpage/error";
import { useEffect, useState } from "react";
import { useAuthStore } from "./useStore/authStore";
import { useTheme } from "./useStore/useTheme";

function App() {
  const { user, setIsAuthenticated } = useAuthStore();
  const [initializing, setInitializing] = useState(true);
  const { theme } = useTheme() as { theme: string };
  useEffect(() => {
    (async () => {
      try {
        await setIsAuthenticated(); // populates `user`
      } finally {
        setInitializing(false);
      }
    })();
  }, [setIsAuthenticated]);

  if (initializing) {
    // Minimal splash; replace with your themed loader if you like
    return <div className="grid h-screen place-items-center text-neutral-300">Initializing…</div>;
  }

  return (
  
    <div data-theme={theme} className="h-screen w-screen">
      <Routes>
        {/* Public-only: keep authed users out of /auth */}
        <Route element={<PublicOnlyRoute isAuthed={!!user} />}>
          <Route path="/auth" element={<Auth />} />
        </Route>

        {/* Private area */}
        <Route element={<ProtectedRoute isAuthed={!!user} />}>
          <Route element={<MainPage />}>
            <Route index element={<Dashboard />} />
            <Route path="/scraper" element={<Scrapper />} />
            <Route path="/settings" element={<Stng />} />
          </Route>
        </Route>

        {/* Optional: redirect old paths */}
        <Route path="/scrapper" element={<Navigate to="/scraper" replace />} />
        <Route path="/setting" element={<Navigate to="/settings" replace />} />

        {/* 404 */}
        <Route
          path="*"
          element={
            <ScraperErrorPage
              code="404"
              title="Page Not Found"
              message="We couldn't route this request."
              hint="Check the URL or use the sidebar to navigate."
            />
          }
        />
      </Routes>
    </div>
  
  );
}

export default App;

/* ---------- Route guards ---------- */

function ProtectedRoute({ isAuthed }: { isAuthed: boolean }) {
  if (!isAuthed) return <Navigate to="/auth" replace />;
  return <Outlet />;
}

function PublicOnlyRoute({ isAuthed }: { isAuthed: boolean }) {
  if (isAuthed) return <Navigate to="/" replace />;
  return <Outlet />;
}
