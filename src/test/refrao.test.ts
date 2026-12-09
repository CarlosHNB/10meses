import { describe, expect, it } from "vitest";
import { andamento, emSegundos, inicioDoToque } from "@/lib/refrao";

describe("refrão", () => {
  it("lê minutos e segundos", () => {
    expect(emSegundos("1:05")).toBe(65);
    expect(emSegundos("42")).toBe(42);
    expect(emSegundos("abc")).toBe(0);
  });

  it("toca só o refrão: fora dele, volta para o começo do refrão", () => {
    expect(inicioDoToque(0, 45, 75)).toBe(45);
    expect(inicioDoToque(75, 45, 75)).toBe(45);
    expect(inicioDoToque(120, 45, 75)).toBe(45);
    expect(inicioDoToque(60, 45, 75)).toBe(60);
  });

  it("mede o andamento dentro do refrão", () => {
    expect(andamento(60, 45, 75)).toBe(0.5);
    expect(andamento(10, 45, 75)).toBe(0);
    expect(andamento(200, 45, 75)).toBe(1);
  });
});
