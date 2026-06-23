import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  FileText,
  GitBranch,
  Layers,
  Lock,
  Share2,
  Sparkles,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Logo } from "../components/ui/logo";
import { TEMPLATE_GROUPS, ALL_TEMPLATES } from "../data/templates";

const FEATURES = [
  { icon: FileText, title: "Editor poderoso", desc: "Markdown, auto-save e organização por projeto." },
  { icon: Layers, title: "90+ templates", desc: "Modelos prontos para todas as fases de TI." },
  { icon: GitBranch, title: "Versionamento", desc: "Acompanhe o histórico de cada documento." },
  { icon: Share2, title: "Colaboração", desc: "Compartilhe com leitores, editores e admins." },
  { icon: Lock, title: "Controle de acesso", desc: "Papéis e permissões granulares." },
  { icon: Zap, title: "Exportação", desc: "Baixe em Markdown e HTML em um clique." },
];

const STATS = [
  { value: `${ALL_TEMPLATES.length}+`, label: "Templates" },
  { value: `${TEMPLATE_GROUPS.length}`, label: "Categorias" },
  { value: "99.9%", label: "Disponibilidade" },
  { value: "∞", label: "Documentos" },
];

const FAQ = [
  { q: "O VeloraDocs é gratuito?", a: "Você pode começar gratuitamente e criar quantos projetos quiser." },
  { q: "Posso exportar meus documentos?", a: "Sim, exporte em Markdown e HTML diretamente do editor." },
  { q: "Existem templates prontos?", a: `Sim, mais de ${ALL_TEMPLATES.length} templates cobrindo gestão, UML, arquitetura, testes e mais.` },
  { q: "Meus dados ficam salvos?", a: "Sim, tudo é persistido com segurança no seu workspace." },
];

const TESTIMONIALS = [
  { name: "Mariana Alves", role: "Tech Lead", text: "Padronizamos toda a documentação dos squads. Economia de horas por semana." },
  { name: "Rafael Souza", role: "Arquiteto de Software", text: "Os templates de arquitetura C4 e ADR são excelentes. Adoção imediata pelo time." },
  { name: "Carla Mendes", role: "PO", text: "Centralizou requisitos, user stories e backlog num lugar lindo e rápido." },
];

export function LandingPage() {
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-zinc-800/70 bg-zinc-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold">
            <Logo />
            Velora<span className="text-red-500"></span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
            <a href="#recursos" className="hover:text-white">Recursos</a>
            <a href="#templates" className="hover:text-white">Templates</a>
            <a href="#depoimentos" className="hover:text-white">Depoimentos</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost"><Link to="/entrar">Entrar</Link></Button>
            <Button asChild><Link to="/cadastro">Começar</Link></Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-red-600/20 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-xs text-red-400">
              <Sparkles className="h-3.5 w-3.5" /> Documentação de TI sem fricção
            </span>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Documente.<br />
              <span className="bg-gradient-to-r from-red-500 to-red-300 bg-clip-text text-transparent">Colabore. Entregue.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-zinc-400">
              A plataforma completa para criar, organizar e compartilhar a documentação dos seus projetos de tecnologia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link to="/cadastro">Criar conta grátis <ArrowRight className="h-4 w-4" /></Link></Button>
              <Button asChild size="lg" variant="secondary"><a href="#recursos">Ver recursos</a></Button>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm text-zinc-500">
              <Check className="h-4 w-4 text-red-500" /> · Comece em 1 minuto
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card overflow-hidden p-2"
          >
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
              <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">💳</span>
                  <span className="font-semibold">Plataforma de Pagamentos</span>
                </div>
                <span className="rounded-full bg-red-600/15 px-2 py-1 text-xs text-red-400">Em andamento</span>
              </div>
              <div className="space-y-2">
                {["Termo de Abertura", "Arquitetura C4", "Plano de Testes", "Matriz RACI"].map((d, i) => (
                  <motion.div
                    key={d}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center justify-between rounded-lg bg-zinc-900/70 px-3 py-2.5 text-sm"
                  >
                    <span className="flex items-center gap-2 text-zinc-300"><FileText className="h-4 w-4 text-red-400" /> {d}</span>
                    <span className="text-xs text-zinc-600">v{i + 1}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-zinc-800/70 bg-zinc-950/40">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-4xl font-extrabold text-white">{s.value}</p>
              <p className="mt-1 text-sm text-zinc-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="recursos" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Tudo que seu time precisa</h2>
          <p className="mt-3 text-zinc-400">Recursos pensados para squads de alta performance.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              transition={{ delay: i * 0.05 }}
              className="card p-6 transition-colors hover:border-red-600/40"
            >
              <motion.div
                whileHover={{ rotate: 8, scale: 1.08 }}
                className="grid h-11 w-11 place-items-center rounded-xl bg-red-600/15 text-red-400"
              >
                <f.icon className="h-5 w-5" />
              </motion.div>
              <h3 className="mt-4 font-semibold text-white">{f.title}</h3>
              <p className="mt-1 text-sm text-zinc-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TEMPLATES */}
      <section id="templates" className="border-y border-zinc-800/70 bg-zinc-950/40">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Biblioteca de templates</h2>
            <p className="mt-3 text-zinc-400">{ALL_TEMPLATES.length} modelos prontos, de gestão a DevOps.</p>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {TEMPLATE_GROUPS.map((g) => (
              <span key={g.category} className="rounded-full border border-zinc-800 bg-zinc-900/60 px-3.5 py-1.5 text-sm text-zinc-300">
                {g.icon} {g.category}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="depoimentos" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Quem usa, recomenda</h2>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              transition={{ delay: i * 0.08 }}
              className="card p-6"
            >
              <p className="text-zinc-300">"{t.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-red-600/20 font-bold text-red-400">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-white">{t.name}</p>
                  <p className="text-xs text-zinc-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-zinc-800/70 bg-zinc-950/40">
        <div className="mx-auto max-w-3xl px-5 py-20">
          <h2 className="text-center text-3xl font-bold md:text-4xl">Perguntas frequentes</h2>
          <div className="mt-10 space-y-3">
            {FAQ.map((item, i) => (
              <div key={item.q} className="card overflow-hidden">
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                >
                  <span className="font-medium text-white">{item.q}</span>
                  <motion.span animate={{ rotate: faqOpen === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown className="h-5 w-5 text-zinc-500" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {faqOpen === i && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-sm text-zinc-400">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="card relative overflow-hidden p-10 text-center md:p-16">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-red-600/10 to-transparent" />
          <h2 className="relative text-3xl font-bold md:text-4xl">Pronto para começar?</h2>
          <p className="relative mx-auto mt-3 max-w-md text-zinc-400">
            Crie seu workspace de documentação agora, é grátis.
          </p>
          <Button asChild size="lg" className="relative mt-8">
            <Link to="/cadastro">Criar conta grátis <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-zinc-800/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-zinc-500 md:flex-row">
          <div className="flex items-center gap-2 font-semibold text-zinc-300">
            <Logo size="sm" />
            VeloraDocs
          </div>
          <p>© {new Date().getFullYear()} Velora — Documentação profissional de TI.</p>
        </div>
      </footer>
    </div>
  );
}
