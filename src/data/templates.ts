export type TemplateGroup = {
  category: string;
  icon: string;
  items: string[];
};

export const TEMPLATE_GROUPS: TemplateGroup[] = [
  {
    category: "Gestão do Projeto",
    icon: "📋",
    items: [
      "Termo de Abertura",
      "Plano do Projeto",
      "Escopo do Projeto",
      "Cronograma",
      "Matriz RACI",
      "Análise SWOT",
      "Business Model Canvas",
      "Lean Canvas",
      "Business Case",
      "Relatório de Status",
    ],
  },
  {
    category: "Levantamento de Requisitos",
    icon: "📝",
    items: [
      "Requisitos Funcionais",
      "Requisitos Não Funcionais",
      "Regras de Negócio",
      "User Stories",
      "Casos de Uso",
      "Critérios de Aceitação",
      "Product Backlog",
      "Histórias de Usuário",
      "Épicos",
      "Personas",
    ],
  },
  {
    category: "Análise do Sistema",
    icon: "🔍",
    items: [
      "Documento de Visão",
      "Documento de Escopo",
      "Documento de Análise",
      "BPMN",
      "Fluxograma",
      "Jornada do Usuário",
    ],
  },
  {
    category: "UML",
    icon: "📐",
    items: [
      "Diagrama de Casos de Uso",
      "Especificação de Casos de Uso",
      "Diagrama de Classes",
      "Diagrama de Sequência",
      "Diagrama de Atividades",
      "Diagrama de Estados",
      "Diagrama de Comunicação",
      "Diagrama de Componentes",
      "Diagrama de Implantação",
      "Diagrama de Objetos",
      "Diagrama de Pacotes",
    ],
  },
  {
    category: "Arquitetura",
    icon: "🏗️",
    items: [
      "Documento de Arquitetura",
      "Arquitetura C4",
      "Diagrama de Contexto",
      "Diagrama de Containers",
      "Diagrama de Componentes",
      "ADR (Architecture Decision Record)",
      "Arquitetura de Microsserviços",
      "Arquitetura Monolítica",
      "Arquitetura Serverless",
    ],
  },
  {
    category: "Banco de Dados",
    icon: "🗄️",
    items: [
      "DER (Diagrama Entidade-Relacionamento)",
      "Modelo Conceitual",
      "Modelo Lógico",
      "Modelo Físico",
      "Dicionário de Dados",
      "Scripts SQL",
      "Modelo Relacional",
    ],
  },
  {
    category: "UX/UI",
    icon: "🎨",
    items: [
      "Wireframe",
      "Mockup",
      "Protótipo",
      "User Flow",
      "Jornada do Usuário",
      "Design System",
      "Guia de Estilo",
      "Biblioteca de Componentes",
      "Manual da Marca",
    ],
  },
  {
    category: "Desenvolvimento",
    icon: "💻",
    items: [
      "Documentação Técnica",
      "README",
      "Guia de Instalação",
      "Guia de Configuração",
      "Guia de Deploy",
      "Estrutura do Projeto",
      "Convenções de Código",
      "Padrão de Commits",
      "Swagger / OpenAPI",
    ],
  },
  {
    category: "Testes",
    icon: "🧪",
    items: [
      "Plano de Testes",
      "Casos de Teste",
      "Testes Unitários",
      "Testes de Integração",
      "Testes E2E",
      "Testes de Performance",
      "Testes de Segurança",
    ],
  },
  {
    category: "DevOps",
    icon: "⚙️",
    items: [
      "CI/CD",
      "Infraestrutura como Código",
      "Monitoramento",
      "Backup",
      "Recuperação de Desastres",
      "Logs",
      "Observabilidade",
    ],
  },
  {
    category: "Segurança",
    icon: "🔒",
    items: [
      "LGPD",
      "Controle de Acesso",
      "Gestão de Riscos",
      "Vulnerabilidades",
      "Auditoria",
    ],
  },
  {
    category: "Manuais",
    icon: "📚",
    items: [
      "Manual do Usuário",
      "Manual do Administrador",
      "Manual Técnico",
      "FAQ",
      "Guia de Operação",
      "Guia de Suporte",
    ],
  },
  {
    category: "Entrega",
    icon: "🚀",
    items: [
      "Relatório Final",
      "Checklist de Entrega",
      "Termo de Aceite",
      "Lições Aprendidas",
      "Release Notes",
      "Changelog",
    ],
  },
];

export type FlatTemplate = {
  id: string;
  name: string;
  category: string;
  icon: string;
  content: string;
};

function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const ALL_TEMPLATES: FlatTemplate[] = TEMPLATE_GROUPS.flatMap((group) =>
  group.items.map((name) => ({
    id: `${slugify(group.category)}--${slugify(name)}`,
    name,
    category: group.category,
    icon: group.icon,
    content: buildTemplateContent(group.category, name),
  }))
);

function buildTemplateContent(category: string, name: string) {
  return [
    `# ${name}`,
    "",
    `> Categoria: ${category}`,
    "",
    "## Objetivo",
    "Descreva o objetivo principal deste documento.",
    "",
    "## Contexto",
    "Apresente o contexto e as premissas relevantes.",
    "",
    "## Conteúdo",
    "- Ponto 1",
    "- Ponto 2",
    "- Ponto 3",
    "",
    "## Responsáveis",
    "| Papel | Nome | Responsabilidade |",
    "| --- | --- | --- |",
    "| Autor |  |  |",
    "| Revisor |  |  |",
    "",
    "## Checklist",
    "- [ ] Item revisado",
    "- [ ] Item aprovado",
    "",
    "## Observações",
    "Anote aqui informações adicionais.",
    "",
  ].join("\n");
}
