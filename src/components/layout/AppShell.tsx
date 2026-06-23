import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Shield,
  Sparkles,
  UserCircle,
  X,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Logo } from "../ui/logo";
import { useAuthStore } from "../../store/auth";

type AppShellProps = {
  children: ReactNode;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  search?: string;
  onSearch?: (value: string) => void;
};

const baseItems = [
  { to: "/app", label: "Visão Geral", icon: LayoutDashboard },
  { to: "/app/projetos", label: "Projetos", icon: FolderKanban },
  { to: "/app/documentos", label: "Documentos", icon: FileText },
  { to: "/app/templates", label: "Templates", icon: Sparkles },
  { to: "/app/perfil", label: "Perfil", icon: UserCircle },
];

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const items =
    user?.role === "ADMIN"
      ? [...baseItems, { to: "/app/admin", label: "Painel Admin", icon: Shield }]
      : baseItems;

  return (
    <div className="flex h-full flex-col">
      <Link to="/app" onClick={onNavigate} className="mb-8 flex items-center gap-2 px-2 text-lg font-bold">
        <Logo />
        <span>
          Velora<span className="text-red-500"></span>
        </span>
      </Link>

      <nav className="flex-1 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            item.to === "/app" ? location.pathname === "/app" : location.pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active ? "text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-red-600/15 ring-1 ring-red-600/40"
                />
              )}
              {!active && (
                <span className="absolute inset-0 rounded-xl bg-zinc-800/0 transition-colors group-hover:bg-zinc-800/70" />
              )}
              <Icon className={`relative h-4.5 w-4.5 transition-transform group-hover:scale-110 ${active ? "text-red-500" : ""}`} />
              <span className="relative">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-3 rounded-xl bg-zinc-900/60 p-3 ring-1 ring-zinc-800">
          {user?.avatarUrl ? (
            <img src={user.avatarUrl} alt="avatar" className="h-9 w-9 rounded-full object-cover" />
          ) : (
            <div className="grid h-9 w-9 place-items-center rounded-full bg-zinc-700 text-sm font-bold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">{user?.name}</p>
            <p className="truncate text-xs text-zinc-500">{user?.email}</p>
          </div>
        </div>
        <Button
          variant="secondary"
          className="w-full"
          onClick={() => {
            logout();
            navigate("/entrar");
          }}
        >
          <LogOut className="h-4 w-4" /> Sair
        </Button>
      </div>
    </div>
  );
}

export function AppShell({ children, title, subtitle, actions, search, onSearch }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex w-full max-w-[1500px]">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-zinc-800/80 bg-zinc-950/40 p-4 lg:block">
          <Sidebar />
        </aside>

        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 z-40 bg-black/70 lg:hidden"
              />
              <motion.aside
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                exit={{ x: -300 }}
                transition={{ type: "spring", damping: 26, stiffness: 240 }}
                className="fixed inset-y-0 left-0 z-50 w-72 border-r border-zinc-800 bg-zinc-950 p-4 lg:hidden"
              >
                <button
                  onClick={() => setMobileOpen(false)}
                  className="absolute right-3 top-3 text-zinc-400 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
                <Sidebar onNavigate={() => setMobileOpen(false)} />
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/70 backdrop-blur">
            <div className="flex flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-6">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileOpen(true)}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-zinc-800 text-zinc-300 lg:hidden"
                >
                  <Menu className="h-5 w-5" />
                </button>
                <div>
                  <h1 className="text-lg font-bold text-white md:text-xl">{title}</h1>
                  {subtitle && <p className="text-sm text-zinc-500">{subtitle}</p>}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {onSearch && (
                  <div className="relative w-full md:w-64">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input
                      value={search}
                      onChange={(e) => onSearch(e.target.value)}
                      placeholder="Buscar..."
                      className="input-base pl-9"
                    />
                  </div>
                )}
                {actions}
              </div>
            </div>
          </header>

          <div className="px-4 py-6 md:px-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
