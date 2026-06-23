import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Logo } from "../ui/logo";

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden border-r border-zinc-800 bg-zinc-950 p-12 lg:flex">
        <motion.div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-red-600/20 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-zinc-600/20 blur-3xl"
          animate={{ x: [0, -20, 0], y: [0, -15, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />

        <Link to="/" className="relative flex items-center gap-2 text-xl font-bold">
          <Logo size="lg" animate />
          Velora<span className="text-red-500"></span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="relative space-y-4"
        >
          <h2 className="text-4xl font-bold leading-tight">
            Documentação de TI<br /> profissional e centralizada.
          </h2>
          <p className="max-w-md text-zinc-400">
            Projetos, templates prontos, versionamento e colaboração — tudo em um workspace elegante e rápido.
          </p>
        </motion.div>

        <p className="relative text-sm text-zinc-600">© {new Date().getFullYear()} Velora</p>
      </div>

      <div className="flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md"
        >
          <div className="mb-8 lg:hidden">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold">
              <Logo animate />
              Velora<span className="text-red-500">Docs</span>
            </Link>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl font-bold text-white"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.18 }}
            className="mt-1 text-sm text-zinc-500"
          >
            {subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.35 }}
            className="mt-8"
          >
            {children}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
