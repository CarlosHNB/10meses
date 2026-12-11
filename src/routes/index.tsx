import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { capitulos } from "@/components/story/capitulos";
import { Cover, type Fase } from "@/components/story/Cover";
import { Gramophone } from "@/components/story/Gramophone";
import { Letter } from "@/components/story/Letter";
import { MemoryTree } from "@/components/story/MemoryTree";
import { Postcards } from "@/components/story/Postcards";
import { Snowfall } from "@/components/story/Snowfall";
import { StoryNav } from "@/components/story/StoryNav";
import { Vows } from "@/components/story/Vows";
import { casal } from "@/data/memories";

const titulo = `${casal.titulo} — ${casal.nomes[0]} & ${casal.nomes[1]}`;
const descricao =
  "Um livro de histórias de Natal: a árvore dos dez meses, postais de Paris e Madrid, a vitrola das nossas músicas e uma carta.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: titulo },
      { name: "description", content: descricao },
      { property: "og:title", content: titulo },
      { property: "og:description", content: descricao },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  // The book starts closed: only the cover shows until "Abrir o livro".
  const [fase, setFase] = useState<Fase>("fechado");
  const [voltando, setVoltando] = useState(false);

  useEffect(() => {
    if (fase === "aberto") return;
    const raiz = document.documentElement;
    raiz.style.overflow = "hidden";
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      raiz.style.overflow = "";
    };
  }, [fase]);

  // Each chapter is its own page; only one is on screen at a time.
  const [pagina, setPagina] = useState(0);
  const [sentido, setSentido] = useState<1 | -1>(1);
  const toque = useRef<{ x: number; y: number } | null>(null);

  const ir = (destino: number) => {
    const alvo = Math.min(capitulos.length - 1, Math.max(0, destino));
    if (alvo === pagina) return;
    setSentido(alvo > pagina ? 1 : -1);
    setPagina(alvo);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  useEffect(() => {
    if (fase !== "aberto") return;
    const tecla = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === "ArrowRight") ir(pagina + 1);
      if (e.key === "ArrowLeft") ir(pagina - 1);
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  });

  const paginas: ReactNode[] = [
    <>
      <Vows />
      <MemoryTree />
    </>,
    <Postcards />,
    <Gramophone ativa={fase === "aberto" && pagina === 2} />,
    <Letter />,
  ];
  const anterior = capitulos[pagina - 1];
  const proximo = capitulos[pagina + 1];
  const ultima = pagina === capitulos.length - 1;

  const fechar = () => {
    setVoltando(true);
    setFase("fechado");
  };

  return (
    <MotionConfig reducedMotion="user">
      <Snowfall />
      <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-30" />
      {fase !== "aberto" && (
        <Cover
          fase={fase}
          voltando={voltando}
          onAbrir={() => setFase("abrindo")}
          onDedicatoria={() => setFase("dedicatoria")}
          onVirar={() => setFase("virando")}
          onAberto={() => setFase("aberto")}
        />
      )}
      <div inert={fase !== "aberto"}>
        <StoryNav pagina={pagina} onIr={ir} onFechar={fechar} />
        <main
          className="overflow-x-clip bg-midnight pt-24"
          onTouchStart={(e) => {
            const t = e.touches[0];
            toque.current = t ? { x: t.clientX, y: t.clientY } : null;
          }}
          onTouchEnd={(e) => {
            const t = e.changedTouches[0];
            const de = toque.current;
            toque.current = null;
            if (!t || !de || document.querySelector('[role="dialog"]')) return;
            const dx = t.clientX - de.x;
            const dy = t.clientY - de.y;
            if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) ir(pagina + (dx < 0 ? 1 : -1));
          }}
        >
          {paginas.map((conteudo, i) => (
            <div
              key={capitulos[i]?.id ?? i}
              hidden={i !== pagina}
              className={sentido === 1 ? "page-next" : "page-prev"}
            >
              {conteudo}
            </div>
          ))}
        </main>
        <footer className={`bg-midnight-deep px-4 pt-10 pb-28 text-center ${ultima ? "" : "hidden"}`}>
          <p className="font-script text-3xl text-gold">{casal.rodape.titulo}</p>
          <p className="mt-1 text-base text-parchment/70 italic">
            {casal.rodape.frase} · de {casal.inicio} {casal.rodape.paraSempre}
          </p>
          <button
            type="button"
            onClick={fechar}
            className="mt-6 inline-flex min-h-11 items-center rounded-full border border-gold/50 px-6 font-display text-lg text-gold transition-colors hover:bg-gold/15"
          >
            Fechar o livro
          </button>
        </footer>
        {!ultima && <div aria-hidden="true" className="h-16 bg-midnight-deep" />}
        <nav
          aria-label="Passar de capítulo"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-midnight-deep/90 backdrop-blur-sm"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-3 py-2 sm:px-8">
            <button
              type="button"
              onClick={() => ir(pagina - 1)}
              disabled={!anterior}
              aria-label={anterior ? `Capítulo anterior: ${anterior.nome}` : "Capítulo anterior"}
              className="group flex min-h-11 min-w-0 cursor-pointer items-center gap-1 justify-self-start rounded-full px-3 text-parchment/85 transition-colors hover:bg-gold/15 hover:text-gold disabled:invisible"
            >
              <ChevronLeft aria-hidden="true" className="size-5 shrink-0 text-gold" />
              <span className="truncate text-base italic opacity-55 blur-[5px] transition-[filter,opacity] duration-500 ease-out select-none group-hover:opacity-100 group-hover:blur-none group-focus-visible:opacity-100 group-focus-visible:blur-none group-active:opacity-100 group-active:blur-none">
                {anterior?.nome}
              </span>
            </button>
            <p className="font-display text-base text-gold">
              {capitulos[pagina]?.numero} <span className="text-parchment/60">de</span> IV
            </p>
            <button
              type="button"
              onClick={() => ir(pagina + 1)}
              disabled={!proximo}
              aria-label={proximo ? `Próximo capítulo: ${proximo.nome}` : "Próximo capítulo"}
              className="group flex min-h-11 min-w-0 cursor-pointer items-center gap-1 justify-self-end rounded-full px-3 text-parchment/85 transition-colors hover:bg-gold/15 hover:text-gold disabled:invisible"
            >
              <span className="truncate text-base italic opacity-55 blur-[5px] transition-[filter,opacity] duration-500 ease-out select-none group-hover:opacity-100 group-hover:blur-none group-focus-visible:opacity-100 group-focus-visible:blur-none group-active:opacity-100 group-active:blur-none">
                {proximo?.nome}
              </span>
              <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-gold" />
            </button>
          </div>
        </nav>
      </div>
    </MotionConfig>
  );
}
