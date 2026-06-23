import { useMemo, useState } from "react";
import { AppShell } from "../../components/layout/AppShell";
import { useAuthStore } from "../../store/auth";

export function AdminUsersPage() {
  const users = useAuthStore((s) => s.users);
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () =>
      users.filter(
        (u) =>
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      ),
    [users, search]
  );

  return (
    <AppShell title="Gestão de Usuários" subtitle="Todos os usuários cadastrados." search={search} onSearch={setSearch}>
      <div className="card overflow-hidden">
        <div className="hidden grid-cols-[1fr_1.5fr_120px] gap-4 border-b border-zinc-800 px-5 py-3 text-xs font-medium uppercase tracking-wide text-zinc-500 sm:grid">
          <span>Nome</span>
          <span>E-mail</span>
          <span>Papel</span>
        </div>
        {filtered.map((u) => (
          <div
            key={u.id}
            className="grid grid-cols-1 gap-1 border-b border-zinc-800/60 px-5 py-4 last:border-0 sm:grid-cols-[1fr_1.5fr_120px] sm:items-center sm:gap-4"
          >
            <div className="flex items-center gap-3">
              {u.avatarUrl ? (
                <img src={u.avatarUrl} alt="" className="h-9 w-9 rounded-full object-cover" />
              ) : (
                <div className="grid h-9 w-9 place-items-center rounded-full bg-zinc-700 text-sm font-bold">
                  {u.name.charAt(0).toUpperCase()}
                </div>
              )}
              <span className="font-medium text-white">{u.name}</span>
            </div>
            <span className="text-sm text-zinc-400">{u.email}</span>
            <span
              className={`w-fit rounded-full px-2.5 py-1 text-xs font-medium ${
                u.role === "ADMIN" ? "bg-red-600/15 text-red-400" : "bg-zinc-800 text-zinc-300"
              }`}
            >
              {u.role}
            </span>
          </div>
        ))}
        {filtered.length === 0 && <div className="px-5 py-10 text-center text-zinc-500">Nenhum usuário.</div>}
      </div>
    </AppShell>
  );
}
