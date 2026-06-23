import { motion } from "framer-motion";
import { Activity, FileText, FolderKanban, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { AppShell } from "../../components/layout/AppShell";
import { Button } from "../../components/ui/button";
import { useAuthStore } from "../../store/auth";
import { useDataStore } from "../../store/data";

export function AdminDashboardPage() {
  const users = useAuthStore((s) => s.users);
  const { projects, documents, activities } = useDataStore();

  const stats = [
    { label: "Usuários", value: users.length, icon: Users },
    { label: "Projetos", value: projects.length, icon: FolderKanban },
    { label: "Documentos", value: documents.length, icon: FileText },
    { label: "Eventos", value: activities.length, icon: Activity },
  ];

  return (
    <AppShell
      title="Painel Administrativo"
      subtitle="Visão global da plataforma."
      actions={<Button asChild variant="secondary"><Link to="/app/admin/usuarios">Gerenciar usuários</Link></Button>}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-zinc-400">{s.label}</p>
              <s.icon className="h-5 w-5 text-red-400" />
            </div>
            <p className="mt-3 text-3xl font-bold text-white">{s.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-4 font-semibold text-white">Logs de auditoria</h2>
          <ul className="space-y-2 text-sm">
            {activities.slice(0, 8).map((a) => (
              <li key={a.id} className="flex items-center justify-between rounded-lg bg-zinc-900/50 px-3 py-2">
                <span className="text-zinc-300">{a.message}</span>
                <span className="text-xs text-zinc-600">{new Date(a.createdAt).toLocaleString("pt-BR")}</span>
              </li>
            ))}
            {activities.length === 0 && <li className="text-zinc-500">Sem eventos registrados.</li>}
          </ul>
        </div>

        <div className="card p-5">
          <h2 className="mb-4 font-semibold text-white">Monitoramento</h2>
          <div className="space-y-3">
            {[
              { name: "API", status: "Operacional", ok: true },
              { name: "Banco de dados", status: "Operacional", ok: true },
              { name: "Armazenamento", status: "Operacional", ok: true },
              { name: "E-mail (Resend)", status: "Configurável", ok: true },
            ].map((s) => (
              <div key={s.name} className="flex items-center justify-between rounded-lg bg-zinc-900/50 px-3 py-2.5">
                <span className="text-zinc-300">{s.name}</span>
                <span className="inline-flex items-center gap-2 text-sm text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" /> {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
