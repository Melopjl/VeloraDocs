import { motion } from "framer-motion";
import { Activity, FileText, FolderKanban, Plus, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { AppShell } from "../../components/layout/AppShell";
import { Button } from "../../components/ui/button";
import { useAuthStore } from "../../store/auth";
import { useDataStore } from "../../store/data";

function StatCard({ label, value, icon: Icon, delay }: { label: string; value: number; icon: any; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="card p-5"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">{label}</p>
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-red-600/15 text-red-400">
          <Icon className="h-4.5 w-4.5" />
        </div>
      </div>
      <p className="mt-3 text-3xl font-bold text-white">{value}</p>
    </motion.div>
  );
}

export function UserDashboardPage() {
  const user = useAuthStore((s) => s.user);
  const { projects, documents, activities } = useDataStore();
  const favorites = documents.filter((d) => d.favorite);

  return (
    <AppShell
      title={`Olá, ${user?.name?.split(" ")[0]} 👋`}
      subtitle="Aqui está um resumo do seu workspace."
      actions={
        <Button asChild>
          <Link to="/app/projetos"><Plus className="h-4 w-4" /> Novo projeto</Link>
        </Button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Projetos" value={projects.length} icon={FolderKanban} delay={0} />
        <StatCard label="Documentos" value={documents.length} icon={FileText} delay={0.05} />
        <StatCard label="Favoritos" value={favorites.length} icon={Star} delay={0.1} />
        <StatCard label="Atividades" value={activities.length} icon={Activity} delay={0.15} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-white">Projetos recentes</h2>
            <Link to="/app/projetos" className="text-sm text-red-400 hover:text-red-300">Ver todos</Link>
          </div>
          {projects.length === 0 ? (
            <EmptyState text="Nenhum projeto ainda. Crie o primeiro!" />
          ) : (
            <div className="space-y-3">
              {projects.slice(0, 4).map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-xl bg-zinc-900/60 p-3 ring-1 ring-zinc-800">
                  <div className="grid h-10 w-10 place-items-center rounded-lg text-lg" style={{ background: `${p.color}22` }}>
                    {p.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-white">{p.name}</p>
                    <p className="truncate text-sm text-zinc-500">{p.description}</p>
                  </div>
                  <span className="rounded-full bg-zinc-800 px-2.5 py-1 text-xs text-zinc-300">
                    {p.status.replace("_", " ").toLowerCase()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card p-5">
          <h2 className="mb-4 font-semibold text-white">Atividades recentes</h2>
          {activities.length === 0 ? (
            <EmptyState text="Sem atividades." />
          ) : (
            <ul className="space-y-3">
              {activities.slice(0, 6).map((a) => (
                <li key={a.id} className="flex gap-3 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                  <div>
                    <p className="text-zinc-300">{a.message}</p>
                    <p className="text-xs text-zinc-600">{new Date(a.createdAt).toLocaleString("pt-BR")}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-6 card p-5">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-4.5 w-4.5 text-red-400" />
          <h2 className="font-semibold text-white">Ações rápidas</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <QuickAction to="/app/templates" label="Usar um template" desc="Mais de 90 modelos prontos" />
          <QuickAction to="/app/documentos" label="Criar documento" desc="Editor com auto-save" />
          <QuickAction to="/app/projetos" label="Novo projeto" desc="Organize seu trabalho" />
        </div>
      </div>
    </AppShell>
  );
}

function QuickAction({ to, label, desc }: { to: string; label: string; desc: string }) {
  return (
    <Link
      to={to}
      className="group rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition-all hover:border-red-600/50 hover:bg-zinc-900"
    >
      <p className="font-medium text-white group-hover:text-red-400">{label}</p>
      <p className="text-sm text-zinc-500">{desc}</p>
    </Link>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="grid place-items-center rounded-xl border border-dashed border-zinc-800 py-10 text-center text-sm text-zinc-500">
      {text}
    </div>
  );
}
