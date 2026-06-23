import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

type LogoProps = {
  /** Tamanho do badge/imagem. */
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Anima a entrada do logo (usado nas telas de auth). */
  animate?: boolean;
};

const SIZE_MAP: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "h-7 w-7 text-[11px]",
  md: "h-9 w-9 text-sm",
  lg: "h-10 w-10 text-base",
};

/**
 * Logo da aplicação.
 *
 * Procura automaticamente o arquivo `/logo.png` (veja `public/logo.png`).
 * Caso ainda não exista (projeto recém-baixado), cai de volta para o
 * badge "DF" — sem quebrar o layout e sem ícone de imagem quebrada.
 *
 * Veja o README.md ("Onde colocar sua logo") para instruções completas.
 */
export function Logo({ size = "md", className, animate = false }: LogoProps) {
  const [failed, setFailed] = useState(false);
  const dims = SIZE_MAP[size];

  const content = failed ? (
    <span
      className={cn(
        "grid place-items-center rounded-xl bg-red-600 font-bold text-white shadow-lg shadow-red-900/40",
        dims,
        className
      )}
    >
      DF
    </span>
  ) : (
    <img
      src="/logo.png"
      alt="Logo"
      onError={() => setFailed(true)}
      className={cn("rounded-xl object-cover shadow-lg shadow-red-900/30", dims, className)}
    />
  );

  if (!animate) return content;

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="inline-flex"
    >
      {content}
    </motion.span>
  );
}
