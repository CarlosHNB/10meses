import { motion, useScroll, useSpring } from "motion/react";
import { casal } from "@/data/memories";
import { capitulos } from "./capitulos";

export function StoryNav({
  pagina,
  onIr,
  onFechar,
}: {
  pagina: number;
  onIr: (pagina: number) => void;
  onFechar: () => void;
}) {
  const [a, b] = casal.nomes;
  const { scrollYProgress } = useScroll();
  const progresso = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-linear-to-b from-midnight-deep/90 to-transparent">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progresso }}
        className="h-0.5 origin-left bg-gold shadow-glow"
      />
      <nav
        aria-label="Capítulos"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-8"
      >
        <button
          type="button"
          onClick={onFechar}
          aria-label="Voltar à capa"
          className="min-h-11 font-script text-2xl leading-none text-gold sm:text-3xl"
        >
          {a.charAt(0)} <span className="text-parchment/70">&amp;</span> {b.charAt(0)}
        </button>
        <ul className="flex items-center gap-1 sm:gap-2">
          {capitulos.map((c, i) => {
            const aqui = pagina === i;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => onIr(i)}
                  aria-label={`Capítulo ${c.numero}: ${c.nome}`}
                  {...(aqui ? { "aria-current": "page" as const } : {})}
                  className={`group flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full px-3 transition-colors hover:bg-gold/15 hover:text-gold ${aqui ? "bg-gold/15 text-gold" : "text-parchment/85"}`}
                >
                  <span className="font-display text-base text-gold">{c.numero}</span>
                  {/* Os nomes ficam enevoados de propósito: dá um suspense, e
                      o texto limpa no hover, no foco do teclado e no toque. */}
                  <span
                    className={`hidden text-base italic transition-[filter,opacity] duration-500 ease-out select-none group-hover:opacity-100 group-hover:blur-none group-focus-visible:opacity-100 group-focus-visible:blur-none group-active:opacity-100 group-active:blur-none md:inline ${
                      aqui ? "opacity-100" : "opacity-55 blur-[5px]"
                    }`}
                  >
                    {c.nome}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
