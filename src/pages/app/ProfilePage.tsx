import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, Check, Lock, Trash2, User } from "lucide-react";
import { AppShell } from "../../components/layout/AppShell";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { PasswordInput } from "../../components/ui/password-input";
import { useAuthStore } from "../../store/auth";

export function ProfilePage() {
  const { user, updateProfile, changePassword } = useAuthStore();
  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(user?.name ?? "");
  const [profileMsg, setProfileMsg] = useState("");

  const [pwd, setPwd] = useState({ current: "", next: "", confirm: "" });
  const [pwdMsg, setPwdMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPwd, setSavingPwd] = useState(false);

  function handleAvatar(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setProfileMsg("A imagem deve ter no máximo 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateProfile({ avatarUrl: reader.result as string });
      setProfileMsg("Foto atualizada!");
      setTimeout(() => setProfileMsg(""), 2000);
    };
    reader.readAsDataURL(file);
  }

  function removeAvatar() {
    updateProfile({ avatarUrl: null });
  }

  function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    setTimeout(() => {
      updateProfile({ name });
      setSavingProfile(false);
      setProfileMsg("Perfil salvo!");
      setTimeout(() => setProfileMsg(""), 2000);
    }, 500);
  }

  function savePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwdMsg(null);
    if (pwd.next !== pwd.confirm) {
      setPwdMsg({ type: "err", text: "As senhas não coincidem." });
      return;
    }
    setSavingPwd(true);
    setTimeout(() => {
      const result = changePassword(pwd.current, pwd.next);
      setSavingPwd(false);
      if (result.ok) {
        setPwdMsg({ type: "ok", text: "Senha alterada com sucesso!" });
        setPwd({ current: "", next: "", confirm: "" });
      } else {
        setPwdMsg({ type: "err", text: result.error ?? "Erro ao alterar senha." });
      }
    }, 500);
  }

  return (
    <AppShell title="Perfil" subtitle="Gerencie sua conta, foto e senha.">
      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="card p-6"
        >
          <div className="mb-5 flex items-center gap-2">
            <User className="h-5 w-5 text-red-400" />
            <h2 className="font-semibold text-white">Informações do perfil</h2>
          </div>

          <div className="flex items-center gap-5">
            <div className="relative">
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt="avatar" className="h-20 w-20 rounded-2xl object-cover ring-2 ring-zinc-800" />
              ) : (
                <div className="grid h-20 w-20 place-items-center rounded-2xl bg-zinc-800 text-2xl font-bold ring-2 ring-zinc-700">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
              )}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => fileRef.current?.click()}
                className="absolute -bottom-2 -right-2 grid h-8 w-8 place-items-center rounded-full bg-red-600 text-white shadow-lg hover:bg-red-500"
              >
                <Camera className="h-4 w-4" />
              </motion.button>
              <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatar} className="hidden" />
            </div>
            <div>
              <p className="font-medium text-white">{user?.name}</p>
              <p className="text-sm text-zinc-500">{user?.email}</p>
              {user?.avatarUrl && (
                <button onClick={removeAvatar} className="mt-2 inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-red-400">
                  <Trash2 className="h-3 w-3" /> Remover foto
                </button>
              )}
            </div>
          </div>

          <form onSubmit={saveProfile} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm text-zinc-400">Nome</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} disabled={savingProfile} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm text-zinc-400">E-mail</label>
              <Input value={user?.email ?? ""} disabled className="opacity-60" />
            </div>
            <AnimatePresence>
              {profileMsg && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="inline-flex items-center gap-1.5 text-sm text-emerald-400"
                >
                  <Check className="h-4 w-4" /> {profileMsg}
                </motion.p>
              )}
            </AnimatePresence>
            <Button type="submit" isLoading={savingProfile}>
              {savingProfile ? "Salvando..." : "Salvar alterações"}
            </Button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.08 }}
          className="card p-6"
        >
          <div className="mb-5 flex items-center gap-2">
            <Lock className="h-5 w-5 text-red-400" />
            <h2 className="font-semibold text-white">Alterar senha</h2>
          </div>

          <form onSubmit={savePassword} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm text-zinc-400">Senha atual</label>
              <PasswordInput
                value={pwd.current}
                onChange={(e) => setPwd((p) => ({ ...p, current: e.target.value }))}
                required
                disabled={savingPwd}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm text-zinc-400">Nova senha</label>
              <PasswordInput
                value={pwd.next}
                onChange={(e) => setPwd((p) => ({ ...p, next: e.target.value }))}
                minLength={8}
                required
                disabled={savingPwd}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm text-zinc-400">Confirmar nova senha</label>
              <PasswordInput
                value={pwd.confirm}
                onChange={(e) => setPwd((p) => ({ ...p, confirm: e.target.value }))}
                minLength={8}
                required
                disabled={savingPwd}
              />
            </div>

            <AnimatePresence>
              {pwdMsg && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`text-sm ${pwdMsg.type === "ok" ? "text-emerald-400" : "text-red-400"}`}
                >
                  {pwdMsg.text}
                </motion.p>
              )}
            </AnimatePresence>

            <Button type="submit" isLoading={savingPwd}>
              {savingPwd ? "Alterando..." : "Alterar senha"}
            </Button>
          </form>
        </motion.div>
      </div>
    </AppShell>
  );
}
