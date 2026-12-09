import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Junta um caminho que mora em `public/` (ex.: "/fotos/mes-01.jpg") com o
 * `base` do Vite. Em dev é "/", no GitHub Pages é "/10meses/" — assim os
 * caminhos escritos em `src/data/memories.ts` funcionam nos dois lugares.
 */
export function withBase(caminho: string): string {
  if (!caminho) return caminho;
  if (/^(https?:|data:|blob:|mailto:)/.test(caminho)) return caminho;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${caminho.startsWith("/") ? caminho : `/${caminho}`}`;
}
