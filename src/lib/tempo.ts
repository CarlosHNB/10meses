export type Tempo = { dias: number; horas: number; minutos: number; segundos: number };

/** Whole days, hours, minutes and seconds between two moments; never negative. */
export function tempoJuntos(inicio: Date, agora: Date): Tempo {
  const total = Math.max(0, Math.floor((agora.getTime() - inicio.getTime()) / 1000));
  return {
    dias: Math.floor(total / 86400),
    horas: Math.floor((total % 86400) / 3600),
    minutos: Math.floor((total % 3600) / 60),
    segundos: total % 60,
  };
}
