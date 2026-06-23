import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FolderKanban, Plus, Trash2, X } from "lucide-react";
import { AppShell } from "../../components/layout/AppShell";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { useAuthStore } from "../../store/auth";
import { useDataStore } from "../../store/data";
import type { ProjectStatus } from "../../types";

const ICONS = ["💳", "🚚", "🛒", "📱", "🤖", "☁️", "🔐", "📊", "🧩", "🌐"];
const COLORS = ["#ef4444", "#3f3f46", "#dc2626", "#52525b", "#991b1b", "#71717a"];
const STATUSES: { value: ProjectStatus; label: string }[] = [
  { value: "PLANEJADO", label: "Planejado" },
  { value: "EM_ANDAMENTO", label: "Em andamento" },
  { value: "CONCLUIDO", label: "Concluído" },
  { value: "ARQUIVADO", label: "Arquivado" },
];

export function ProjectsPage() {
  const user = useAuthStore((s) => s.user);
  const { projects, addProject, deleteProject } = useDataStore();
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    status: "PLANEJADO" as ProjectStatus,
    icon: ICONS[0],
    color: COLORS[0],
    tags: "",
  });

  const filtered = useMemo(
    () => projects.filter((p) => p.name.toLowerCase().includes(search.toLowerCase())),
    [projects, search]
  );

  function create(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    addProject({
      ownerId: user.id,
      name: form.name,
      description: form.description,
      status: form.status,
      icon: form.icon,
      color: form.color,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    });
    setForm({ name: "", description: "", status: "PLANEJADO", icon: ICONS[0], color: COLORS[0], tags: "" });
    setOpen(false);
  }

  return (
    <AppShell
      title="Projetos"
      subtitle="Gerencie seus projetos e escopos."
      search={search}
      onSearch={setSearch}
      actions={<Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" /> Novo projeto</Button>}
    >
      {filtered.length === 0 ? (
        <div className="grid place-items-center rounded-2xl border border-dashed border-zinc-800 py-20 text-center">
          <FolderKanban className="mb-3 h-10 w-10 text-zinc-700" />
          <p className="text-zinc-400">Nenhum projeto encontrado.</p>
          <Button className="mt-4" onClick={() => setOpen(true)}><Plus className="h-4 w-4" /> Criar projeto</Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="card group p-5"
            >
              <div className="flex items-start justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-xl text-2xl" style={{ background: `${p.color}22` }}>
                  {p.icon}
                </div>
                <button
                  onClick={() => deleteProject(p.id)}
                  className="text-zinc-600 opacity-0 transition group-hover:opacity-100 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <h3 className="mt-4 font-semibold text-white">{p.name}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-zinc-500">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">#{t}</span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-zinc-800 pt-3">
                <span className="rounded-full bg-red-600/15 px-2.5 py-1 text-xs font-medium text-red-400">
                  {STATUSES.find((s) => s.value === p.status)?.label}
                </span>
                <span className="text-xs text-zinc-600">{new Date(p.createdAt).toLocaleDateString("pt-BR")}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              className="fixed left-1/2 top-1/2 z-50 w-[92%] max-w-lg -translate-x-1/2 -translate-y-1/2"
            >
              <form onSubmit={create} className="card max-h-[90vh] overflow-y-auto p-6">
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-white">Novo projeto</h2>
                  <button type="button" onClick={() => setOpen(false)} className="text-zinc-500 hover:text-white">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-sm text-zinc-400">Nome</label>
                    <Input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm text-zinc-400">Descrição</label>
                    <textarea
                      value={form.description}
                      onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                      rows={3}
                      className="input-base h-auto py-2"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm text-zinc-400">Status</label>
                      <select
                        value={form.status}
                        onChange={(e) => setForm((p) => ({ ...p, status: e.target.value as ProjectStatus }))}
                        className="input-base"
                      >
                        {STATUSES.map((s) => (
                          <option key={s.value} value={s.value} className="bg-zinc-900">{s.label}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm text-zinc-400">Tags (vírgula)</label>
                      <Input value={form.tags} onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))} placeholder="api, mobile" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm text-zinc-400">Ícone</label>
                    <div className="flex flex-wrap gap-2">
                      {ICONS.map((ic) => (
                        <button
                          type="button"
                          key={ic}
                          onClick={() => setForm((p) => ({ ...p, icon: ic }))}
                          className={`grid h-10 w-10 place-items-center rounded-lg text-lg ring-1 ${
                            form.icon === ic ? "bg-red-600/20 ring-red-600" : "bg-zinc-900 ring-zinc-800"
                          }`}
                        >
                          {ic}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm text-zinc-400">Cor</label>
                    <div className="flex gap-2">
                      {COLORS.map((c) => (
                        <button
                          type="button"
                          key={c}
                          onClick={() => setForm((p) => ({ ...p, color: c }))}
                          className={`h-8 w-8 rounded-lg ring-2 ${form.color === c ? "ring-white" : "ring-transparent"}`}
                          style={{ background: c }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end gap-2">
                  <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Cancelar</Button>
                  <Button type="submit">Criar projeto</Button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </AppShell>
  );
}
