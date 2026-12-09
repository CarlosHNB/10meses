import { describe, expect, it } from "vitest";
import { tempoJuntos } from "@/lib/tempo";

describe("tempoJuntos", () => {
  it("counts 284 days from 22/02/2026 to 03/12/2026", () => {
    const t = tempoJuntos(new Date("2026-02-22T00:00:00Z"), new Date("2026-12-03T13:32:05Z"));
    expect(t).toEqual({ dias: 284, horas: 13, minutos: 32, segundos: 5 });
  });

  it("stays at zero before the start date", () => {
    const t = tempoJuntos(new Date("2026-02-22T00:00:00Z"), new Date("2026-01-01T00:00:00Z"));
    expect(t).toEqual({ dias: 0, horas: 0, minutos: 0, segundos: 0 });
  });
});
