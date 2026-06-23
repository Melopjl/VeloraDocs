import { useEffect, useMemo, useRef, useState } from "react";
import { Download, FileText, Plus, Star, Trash2 } from "lucide-react";
import { AppShell } from "../../components/layout/AppShell";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { useAuthStore } from "../../store/auth";
import { useDataStore } from "../../store/data";

export function DocumentsPage() {
  const user = useAuthStore((s) => s.user);
  const { documents, projects, addDocument, updateDocument, deleteDocument, toggleFavorite } = useDataStore();
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(documents[0]?.id ?? null);
  const [saveState, setSaveState] = useState<"salvo" | "salvando" | "editando">("salvo");
  const timer = useRef<number | null>(null);

  const filtered = useMemo(
    () => documents.filter((d) => d.title.toLowerCase().includes(search.toLowerCase())),
    [documents, search]
  );

  const selected = documents.find((d) => d.id === selectedId) ?? null;

  useEffect(() => {
    if (!selectedId && documents.length) setSelectedId(documents[0].id);
  }, [documents, selectedId]);

  function createDoc() {
    if (!user) return;
    const projectId = projects[0]?.id;
    if (!projectId) {
      alert("Crie um projeto primeiro.");
      return;
    }
    const doc = addDocument({
      ownerId: user.id,
      title: "Novo documento",
      content: "# Novo documento\n\nComece a escrever...",
      category: "Desenvolvimento",
      projectId,
    });
    setSelectedId(doc.id);
  }

  function handleChange(patch: { title?: string; content?: string }) {
    if (!selected) return;
    setSaveState("editando");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setSaveState("salvando");
      updateDocument(selected.id, patch);
      window.setTimeout(() => setSaveState("salvo"), 300);
    }, 600);
    // optimistic immediate update for controlled inputs
    updateDocument(selected.id, patch);
  }

  function exportDoc(format: "md" | "html") {
    if (!selected) return;
    let blob: Blob;
    let filename: string;
    if (format === "md") {
      blob = new Blob([selected.content], { type: "text/markdown" });
      filename = `${selected.title}.md`;
    } else {
      const html = `<!doctype html><html><head><meta charset="utf-8"><title>${selected.title}</title></head><body><pre style="font-family:Inter,sans-serif;white-space:pre-wrap">${selected.content}</pre></body></html>`;
      blob = new Blob([html], { type: "text/html" });
      filename = `${selected.title}.html`;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <AppShell
      title="Documentos"
      subtitle="Editor com auto-save, favoritos e exportação."
      search={search}
      onSearch={setSearch}
      actions={<Button onClick={createDoc}><Plus className="h-4 w-4" /> Novo documento</Button>}
    >
      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <div className="card max-h-[75vh] overflow-y-auto p-3">
          {filtered.length === 0 ? (
            <div className="grid place-items-center py-16 text-center text-sm text-zinc-500">
              <FileText className="mb-2 h-8 w-8 text-zinc-700" />
              Nenhum documento.
            </div>
          ) : (
            <div className="space-y-1.5">
              {filtered.map((d) => {
                const project = projects.find((p) => p.id === d.projectId);
                return (
                  <button
                    key={d.id}
                    onClick={() => setSelectedId(d.id)}
                    className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                      selectedId === d.id ? "bg-red-600/15 ring-1 ring-red-600/40" : "hover:bg-zinc-800/60"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-white">{d.title}</p>
                      <p className="truncate text-xs text-zinc-500">{project?.name} · {d.category}</p>
                    </div>
                    {d.favorite && <Star className="h-4 w-4 fill-red-500 text-red-500" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {selected ? (
          <div className="card flex flex-col p-5">
            <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800 pb-4">
              <Input
                value={selected.title}
                onChange={(e) => handleChange({ title: e.target.value })}
                className="flex-1 !h-11 text-lg font-semibold"
              />
              <Button variant="ghost" size="icon" onClick={() => toggleFavorite(selected.id)}>
                <Star className={`h-5 w-5 ${selected.favorite ? "fill-red-500 text-red-500" : ""}`} />
              </Button>
              <Button variant="secondary" size="sm" onClick={() => exportDoc("md")}><Download className="h-3.5 w-3.5" /> MD</Button>
              <Button variant="secondary" size="sm" onClick={() => exportDoc("html")}><Download className="h-3.5 w-3.5" /> HTML</Button>
              <Button variant="danger" size="icon" onClick={() => { deleteDocument(selected.id); setSelectedId(null); }}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center justify-between py-2 text-xs text-zinc-500">
              <span>
                Projeto: {projects.find((p) => p.id === selected.projectId)?.name ?? "—"} · {selected.category}
              </span>
              <span className={saveState === "salvo" ? "text-emerald-400" : "text-amber-400"}>
                {saveState === "salvo" ? "✓ Salvo" : saveState === "salvando" ? "Salvando..." : "Editando..."}
              </span>
            </div>

            <textarea
              value={selected.content}
              onChange={(e) => handleChange({ content: e.target.value })}
              className="mt-2 min-h-[50vh] flex-1 resize-none rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 font-mono text-sm leading-relaxed text-zinc-200 outline-none focus:border-red-600"
              placeholder="Escreva em Markdown..."
            />
          </div>
        ) : (
          <div className="card grid place-items-center p-10 text-center text-zinc-500">
            <div>
              <FileText className="mx-auto mb-3 h-10 w-10 text-zinc-700" />
              <p>Selecione ou crie um documento.</p>
              <Button className="mt-4" onClick={createDoc}><Plus className="h-4 w-4" /> Novo documento</Button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
