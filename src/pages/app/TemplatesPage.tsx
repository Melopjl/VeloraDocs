import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FileDown, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppShell } from "../../components/layout/AppShell";
import { Button } from "../../components/ui/button";
import { TEMPLATE_GROUPS, ALL_TEMPLATES } from "../../data/templates";
import { useAuthStore } from "../../store/auth";
import { useDataStore } from "../../store/data";

export function TemplatesPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const { projects, addDocument } = useDataStore();
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState<string>("Todos");

  const categories = ["Todos", ...TEMPLATE_GROUPS.map((g) => g.category)];

  const filtered = useMemo(() => {
    return ALL_TEMPLATES.filter((t) => {
      const matchCat = activeCat === "Todos" || t.category === activeCat;
      const matchSearch = t.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, activeCat]);

  function useTemplate(name: string, content: string, category: string) {
    if (!user) return;
    const projectId = projects[0]?.id;
    if (!projectId) {
      alert("Crie um projeto antes de usar um template.");
      navigate("/app/projetos");
      return;
    }
    addDocument({ ownerId: user.id, title: name, content, category, projectId });
    navigate("/app/documentos");
  }

  return (
    <AppShell
      title="Templates"
      subtitle={`${ALL_TEMPLATES.length} modelos prontos para documentação de TI.`}
    >
      <div className="relative mb-5 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar template..."
          className="input-base pl-9"
        />
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActiveCat(c)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
              activeCat === c
                ? "bg-red-600 text-white"
                : "bg-zinc-900 text-zinc-400 ring-1 ring-zinc-800 hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.015, 0.3) }}
            className="card group flex flex-col p-4"
          >
            <div className="mb-3 flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-zinc-900 text-lg ring-1 ring-zinc-800">
                {t.icon}
              </span>
              <span className="text-xs text-zinc-500">{t.category}</span>
            </div>
            <h3 className="flex-1 font-medium text-white">{t.name}</h3>
            <Button
              size="sm"
              variant="secondary"
              className="mt-4 w-full group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600"
              onClick={() => useTemplate(t.name, t.content, t.category)}
            >
              <FileDown className="h-3.5 w-3.5" /> Usar template
            </Button>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="grid place-items-center rounded-2xl border border-dashed border-zinc-800 py-20 text-zinc-500">
          Nenhum template encontrado.
        </div>
      )}
    </AppShell>
  );
}
