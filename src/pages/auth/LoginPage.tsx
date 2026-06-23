import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout } from "../../components/layout/AuthLayout";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { PasswordInput } from "../../components/ui/password-input";
import { useAuthStore } from "../../store/auth";

export function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Pequeno delay simulado para dar feedback visual de carregamento.
    setTimeout(() => {
      const result = login({ email, password });
      if (result.ok) {
        navigate("/app");
      } else {
        setError(result.error ?? "Não foi possível entrar.");
        setLoading(false);
      }
    }, 600);
  }

  return (
    <AuthLayout title="Bem-vindo de volta" subtitle="Acesse seu workspace de documentação.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm text-zinc-400">E-mail</label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="voce@empresa.com"
            required
            disabled={loading}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm text-zinc-400">Senha</label>
          <PasswordInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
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
          {loading ? "Entrando..." : "Entrar"}
        </Button>

        <div className="flex items-center justify-between text-sm">
          <Link to="/recuperar-senha" className="text-zinc-400 hover:text-white">Esqueci a senha</Link>
          <Link to="/cadastro" className="font-medium text-red-400 hover:text-red-300">Criar conta</Link>
        </div>

        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-xs text-zinc-500">
        </div>
      </form>
    </AuthLayout>
  );
}
