/** "1:05" → 65. Aceita também só segundos ("42"). Texto inválido vira 0. */
export function emSegundos(tempo: string): number {
  const partes = tempo.trim().split(":").map(Number);
  if (partes.length === 0 || partes.some((p) => !Number.isFinite(p) || p < 0)) return 0;
  return partes.reduce((total, p) => total * 60 + p, 0);
}

/** Onde a agulha desce: continua de onde parou se ainda está no refrão, senão volta ao começo dele. */
export function inicioDoToque(atual: number, inicio: number, fim: number): number {
  return atual >= inicio && atual < fim ? atual : inicio;
}

/** Quanto do refrão já tocou, de 0 a 1. */
export function andamento(atual: number, inicio: number, fim: number): number {
  if (fim <= inicio) return 0;
  return Math.min(1, Math.max(0, (atual - inicio) / (fim - inicio)));
}
