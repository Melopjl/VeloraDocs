import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout } from "../../components/layout/AuthLayout";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { PasswordInput } from "../../components/ui/password-input";
import { useAuthStore } from "../../store/auth";

export function RegisterPage() {
  const navigate = useNavigate();
  const register = useAuthStore((s) => s.register);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (form.name.trim().length < 3) return setError("Informe seu nome completo.");
    if (form.password.length < 8) return setError("A senha deve ter ao menos 8 caracteres.");

    setLoading(true);
    setTimeout(() => {
      const result = register(form);
      if (result.ok) {
        navigate("/app");
      } else {
        setError(result.error ?? "Não foi possível criar a conta.");
        setLoading(false);
      }
    }, 600);
  }

  return (
    <AuthLayout title="Crie sua conta" subtitle="Comece a documentar seus projetos em minutos.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm text-zinc-400">Nome completo</label>
          <Input
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            placeholder="Seu nome"
            required
            disabled={loading}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm text-zinc-400">E-mail</label>
          <Input
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            placeholder="voce@empresa.com"
            required
            disabled={loading}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm text-zinc-400">Senha</label>
          <PasswordInput
            value={form.password}
            onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
            placeholder="Mínimo 8 caracteres"
            required
            minLength={8}
            disabled={loading}
          />
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden rounded-lg bg-red-950/50 px-3 py-2 text-sm text-red-300 ring-1 ring-red-900/60"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        <Button type="submit" className="w-full" size="lg" isLoading={loading}>
          {loading ? "Criando conta..." : "Criar conta"}
        </Button>

        <p className="text-center text-sm text-zinc-400">
          Já tem conta?{" "}
          <Link to="/entrar" className="font-medium text-red-400 hover:text-red-300">Entrar</Link>
        </p>
      </form>
    </AuthLayout>
  );
}
