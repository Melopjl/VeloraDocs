import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/auth/LoginPage";
import { RegisterPage } from "./pages/auth/RegisterPage";
import { ForgotPasswordPage } from "./pages/auth/ForgotPasswordPage";
import { ResetPasswordPage } from "./pages/auth/ResetPasswordPage";
import { UserDashboardPage } from "./pages/app/UserDashboardPage";
import { ProjectsPage } from "./pages/app/ProjectsPage";
import { DocumentsPage } from "./pages/app/DocumentsPage";
import { TemplatesPage } from "./pages/app/TemplatesPage";
import { ProfilePage } from "./pages/app/ProfilePage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { AdminUsersPage } from "./pages/app/AdminUsersPage";
import { useAuthStore } from "./store/auth";
import { useDataStore } from "./store/data";

function ProtectedRoute({ children, adminOnly = false }: { children: ReactNode; adminOnly?: boolean }) {
  const user = useAuthStore((s) => s.user);
  if (!user) return <Navigate to="/entrar" replace />;
  if (adminOnly && user.role !== "ADMIN") return <Navigate to="/app" replace />;
  return <>{children}</>;
}

/** Barra fininha no topo que "carrega" a cada troca de rota — feedback visual leve e elegante. */
function RouteLoadingBar() {
  const location = useLocation();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);
    const timeout = setTimeout(() => setActive(false), 420);
    return () => clearTimeout(timeout);
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={location.pathname}
          className="fixed left-0 top-0 z-[100] h-0.5 bg-gradient-to-r from-red-600 via-red-400 to-red-600"
          initial={{ width: "0%", opacity: 1 }}
          animate={{ width: "90%" }}
          exit={{ width: "100%", opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const location = useLocation();
  const bootstrap = useAuthStore((s) => s.bootstrap);
  const user = useAuthStore((s) => s.user);
  const seed = useDataStore((s) => s.seed);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  useEffect(() => {
    if (user) seed(user.id);
  }, [user, seed]);

  return (
    <>
      <RouteLoadingBar />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <Routes location={location}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/entrar" element={<LoginPage />} />
            <Route path="/cadastro" element={<RegisterPage />} />
            <Route path="/recuperar-senha" element={<ForgotPasswordPage />} />
            <Route path="/resetar-senha" element={<ResetPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />

            <Route path="/app" element={<ProtectedRoute><UserDashboardPage /></ProtectedRoute>} />
            <Route path="/app/projetos" element={<ProtectedRoute><ProjectsPage /></ProtectedRoute>} />
            <Route path="/app/documentos" element={<ProtectedRoute><DocumentsPage /></ProtectedRoute>} />
            <Route path="/app/templates" element={<ProtectedRoute><TemplatesPage /></ProtectedRoute>} />
            <Route path="/app/perfil" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/app/admin" element={<ProtectedRoute adminOnly><AdminDashboardPage /></ProtectedRoute>} />
            <Route path="/app/admin/usuarios" element={<ProtectedRoute adminOnly><AdminUsersPage /></ProtectedRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
