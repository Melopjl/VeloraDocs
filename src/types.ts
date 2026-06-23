export type Role = "ADMIN" | "USER";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string | null;
  passwordHash?: string;
};

export type ProjectStatus = "PLANEJADO" | "EM_ANDAMENTO" | "CONCLUIDO" | "ARQUIVADO";

export type Project = {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  color: string;
  icon: string;
  tags: string[];
  ownerId: string;
  createdAt: string;
};

export type DocumentItem = {
  id: string;
  title: string;
  content: string;
  category: string;
  projectId: string;
  ownerId: string;
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ActivityItem = {
  id: string;
  message: string;
  createdAt: string;
};
