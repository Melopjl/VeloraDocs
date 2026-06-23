import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "../types";

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

// Hash simples só para demonstração local (não é criptografia real).
function simpleHash(text: string) {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }
  return String(hash);
}

type RegisterInput = { name: string; email: string; password: string };
type LoginInput = { email: string; password: string };

type AuthState = {
  user: User | null;
  users: User[];
  initialized: boolean;

  bootstrap: () => void;
  register: (input: RegisterInput) => { ok: boolean; error?: string };
  login: (input: LoginInput) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (patch: { name?: string; avatarUrl?: string | null }) => void;
  changePassword: (current: string, next: string) => { ok: boolean; error?: string };
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      users: [],
      initialized: false,

      bootstrap: () => {
        if (get().initialized) return;
        const adminExists = get().users.some((u) => u.email === "admin@docforge.com");
        if (!adminExists) {
          set((state) => ({
            users: [
              ...state.users,
              {
                id: uid(),
                name: "Administrador",
                email: "admin@docforge.com",
                role: "ADMIN",
                avatarUrl: null,
                passwordHash: simpleHash("admin1234"),
              },
            ],
          }));
        }
        set({ initialized: true });
      },

      register: ({ name, email, password }) => {
        const normalized = email.trim().toLowerCase();
        if (get().users.some((u) => u.email === normalized)) {
          return { ok: false, error: "Este e-mail já está cadastrado." };
        }
        const newUser: User = {
          id: uid(),
          name: name.trim(),
          email: normalized,
          role: "USER",
          avatarUrl: null,
          passwordHash: simpleHash(password),
        };
        set((state) => ({ users: [...state.users, newUser], user: newUser }));
        return { ok: true };
      },

      login: ({ email, password }) => {
        const normalized = email.trim().toLowerCase();
        const found = get().users.find((u) => u.email === normalized);
        if (!found || found.passwordHash !== simpleHash(password)) {
          return { ok: false, error: "E-mail ou senha inválidos." };
        }
        set({ user: found });
        return { ok: true };
      },

      logout: () => set({ user: null }),

      updateProfile: (patch) => {
        const current = get().user;
        if (!current) return;
        const updated = { ...current, ...patch };
        set((state) => ({
          user: updated,
          users: state.users.map((u) => (u.id === updated.id ? updated : u)),
        }));
      },

      changePassword: (currentPass, nextPass) => {
        const current = get().user;
        if (!current) return { ok: false, error: "Sessão expirada." };
        if (current.passwordHash !== simpleHash(currentPass)) {
          return { ok: false, error: "Senha atual incorreta." };
        }
        if (nextPass.length < 8) {
          return { ok: false, error: "A nova senha deve ter ao menos 8 caracteres." };
        }
        const updated = { ...current, passwordHash: simpleHash(nextPass) };
        set((state) => ({
          user: updated,
          users: state.users.map((u) => (u.id === updated.id ? updated : u)),
        }));
        return { ok: true };
      },
    }),
    { name: "docforge-auth" }
  )
);
