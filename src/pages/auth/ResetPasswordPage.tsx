import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { AuthLayout } from "../../components/layout/AuthLayout";
import { Button } from "../../components/ui/button";
import { PasswordInput } from "../../components/ui/password-input";

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      setTimeout(() => navigate("/entrar"), 1200);
    }, 700);
  }

  return (
    <AuthLayout title="Definir nova senha" subtitle="Escolha uma senha forte e segura.">
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-3 text-sm text-emerald-300 ring-1 ring-zinc-800"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.1 }}
            >
              <CheckCircle2 className="h-5 w-5 shrink-0" />
            </motion.span>
            Senha atualizada! Redirecionando para o login...
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <label className="text-sm text-zinc-400">Nova senha</label>
              <PasswordInput
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 8 caracteres"
                minLength={8}
                required
                disabled={loading}
              />
            </div>
            <Button type="submit" className="w-full" size="lg" isLoading={loading}>
              {loading ? "Salvando..." : "Salvar nova senha"}
            </Button>
            <p className="text-center text-sm text-zinc-400">
              <Link to="/entrar" className="text-red-400 hover:text-red-300">Voltar para o login</Link>
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
