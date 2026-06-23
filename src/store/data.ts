import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ActivityItem, DocumentItem, Project, ProjectStatus } from "../types";

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function now() {
  return new Date().toISOString();
}

type CreateProjectInput = {
  ownerId: string;
  name: string;
  description: string;
  status: ProjectStatus;
  color: string;
  icon: string;
  tags: string[];
};

type CreateDocumentInput = {
  ownerId: string;
  title: string;
  content: string;
  category: string;
  projectId: string;
};

type DataState = {
  projects: Project[];
  documents: DocumentItem[];
  activities: ActivityItem[];
  seeded: boolean;

  seed: (ownerId: string) => void;
  addProject: (input: CreateProjectInput) => Project;
  updateProject: (id: string, patch: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  addDocument: (input: CreateDocumentInput) => DocumentItem;
  updateDocument: (id: string, patch: Partial<DocumentItem>) => void;
  deleteDocument: (id: string) => void;
  toggleFavorite: (id: string) => void;

  pushActivity: (message: string) => void;
};

export const useDataStore = create<DataState>()(
  persist(
    (set, get) => ({
      projects: [],
      documents: [],
      activities: [],
      seeded: false,

      seed: (ownerId) => {
        if (get().seeded) return;
        const baseProjects: Project[] = [
          {
            id: uid(),
            name: "Plataforma de Pagamentos",
            description: "Modernização do gateway de pagamentos e antifraude.",
            status: "EM_ANDAMENTO",
            color: "#ef4444",
            icon: "💳",
            tags: ["fintech", "backend", "segurança"],
            ownerId,
            createdAt: now(),
          },
          {
            id: uid(),
            name: "App Mobile de Logística",
            description: "Aplicativo de rastreamento e otimização de rotas.",
            status: "PLANEJADO",
            color: "#3f3f46",
            icon: "🚚",
            tags: ["mobile", "ux", "mapas"],
            ownerId,
            createdAt: now(),
          },
        ];

        const baseDocs: DocumentItem[] = [
          {
            id: uid(),
            title: "Termo de Abertura",
            content: "# Termo de Abertura\n\nObjetivo inicial do projeto.",
            category: "Gestão do Projeto",
            projectId: baseProjects[0].id,
            ownerId,
            favorite: true,
            createdAt: now(),
            updatedAt: now(),
          },
          {
            id: uid(),
            title: "Requisitos Funcionais",
            content: "# Requisitos Funcionais\n\nLista de requisitos.",
            category: "Levantamento de Requisitos",
            projectId: baseProjects[0].id,
            ownerId,
            favorite: false,
            createdAt: now(),
            updatedAt: now(),
          },
        ];

        set({
          projects: baseProjects,
          documents: baseDocs,
          activities: [
            { id: uid(), message: "Workspace inicial criado", createdAt: now() },
          ],
          seeded: true,
        });
      },

      addProject: (input) => {
        const project: Project = {
          id: uid(),
          createdAt: now(),
          ...input,
        };
        set((state) => ({ projects: [project, ...state.projects] }));
        get().pushActivity(`Projeto "${project.name}" criado`);
        return project;
      },

      updateProject: (id, patch) => {
        set((state) => ({
          projects: state.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        }));
      },

      deleteProject: (id) => {
        const project = get().projects.find((p) => p.id === id);
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
          documents: state.documents.filter((d) => d.projectId !== id),
        }));
        if (project) get().pushActivity(`Projeto "${project.name}" removido`);
      },

      addDocument: (input) => {
        const doc: DocumentItem = {
          id: uid(),
          favorite: false,
          createdAt: now(),
          updatedAt: now(),
          ...input,
        };
        set((state) => ({ documents: [doc, ...state.documents] }));
        get().pushActivity(`Documento "${doc.title}" criado`);
        return doc;
      },

      updateDocument: (id, patch) => {
        set((state) => ({
          documents: state.documents.map((d) =>
            d.id === id ? { ...d, ...patch, updatedAt: now() } : d
          ),
        }));
        const doc = get().documents.find((d) => d.id === id);
        if (doc) get().pushActivity(`Documento "${doc.title}" atualizado`);
      },

      deleteDocument: (id) => {
        const doc = get().documents.find((d) => d.id === id);
        set((state) => ({ documents: state.documents.filter((d) => d.id !== id) }));
        if (doc) get().pushActivity(`Documento "${doc.title}" removido`);
      },

      toggleFavorite: (id) => {
        set((state) => ({
          documents: state.documents.map((d) =>
            d.id === id ? { ...d, favorite: !d.favorite } : d
          ),
        }));
      },

      pushActivity: (message) => {
        set((state) => ({
          activities: [{ id: uid(), message, createdAt: now() }, ...state.activities].slice(0, 30),
        }));
      },
    }),
    { name: "docforge-data" }
  )
);
