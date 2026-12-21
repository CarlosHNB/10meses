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

/** Tempo da virada da folha; casa com a animação em styles.css. */
const DURACAO_DA_VIRADA = 1000;

type Virar = { de: number; para: number; sentido: 1 | -1 };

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
  /** Capítulos que a pessoa já abriu: só esses têm o nome revelado na navegação. */
  const [visitados, setVisitados] = useState<ReadonlySet<number>>(() => new Set([0]));
  useEffect(() => {
    setVisitados((v) => (v.has(pagina) ? v : new Set(v).add(pagina)));
  }, [pagina]);
  /** A folha que está virando agora, se houver uma virada no meio. */
  const [virando, setVirando] = useState<Virar | null>(null);
  /** Onde a página estava na tela quando a virada começou (pode estar rolada). */
  const deslocamento = useRef(0);
  const relogio = useRef<number | null>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);

  const ir = (destino: number) => {
    const alvo = Math.min(capitulos.length - 1, Math.max(0, destino));
    if (alvo === pagina || virando) return;
    const sentido: 1 | -1 = alvo > pagina ? 1 : -1;
    // Ao avançar, a folha que sai mantém o pedaço que estava na tela; ao voltar,
    // a folha que entra vem do começo dela.
    const atual = document.querySelector<HTMLElement>(`[data-pagina="${pagina}"]`);
    deslocamento.current = sentido === 1 && atual ? atual.getBoundingClientRect().top : 0;
    setVirando({ de: pagina, para: alvo, sentido });
    // A página de baixo já fica no começo, mas a folha presa na tela não se mexe.
    window.scrollTo({ top: 0, behavior: "instant" });
    if (relogio.current) window.clearTimeout(relogio.current);
    relogio.current = window.setTimeout(() => {
      setPagina(alvo);
      setVirando(null);
      window.scrollTo({ top: 0, behavior: "instant" });
    }, DURACAO_DA_VIRADA);
  };

  useEffect(() => {
    return () => {
      if (relogio.current) window.clearTimeout(relogio.current);
    };
  }, []);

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
    <Gramophone ativa={fase === "aberto" && pagina === 2 && virando?.de !== 2} />,
    <Letter ativa={fase === "aberto" && pagina === 3 && virando?.de !== 3} />,
  ];
  const anterior = capitulos[pagina - 1];
  const proximo = capitulos[pagina + 1];
  const anteriorConhecido = !!anterior && visitados.has(pagina - 1);
  const proximoConhecido = !!proximo && visitados.has(pagina + 1);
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
        <StoryNav pagina={pagina} visitados={visitados} onIr={ir} onFechar={fechar} />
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
            if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2)
              ir(pagina + (dx < 0 ? 1 : -1));
          }}
        >
          {virando && (
            <div
              aria-hidden="true"
              className="sombra-lombada pointer-events-none fixed inset-0 z-10"
            />
          )}
          {paginas.map((conteudo, i) => {
            // A folha é a página que está saindo (ao avançar) ou a que está voltando
            // (ao retroceder). Ela gira na frente, e a outra aparece por baixo.
            const folha = virando
              ? virando.sentido === 1
                ? i === virando.de
                : i === virando.para
              : false;
            const visivel =
              i === pagina || (virando ? i === virando.de || i === virando.para : false);
            return (
              <div
                key={capitulos[i]?.id ?? i}
                data-pagina={i}
                hidden={!visivel}
                className={
                  folha
                    ? `folha pointer-events-none fixed inset-x-0 top-0 z-20 h-[100svh] ${
                        virando?.sentido === 1 ? "folha-vira" : "folha-volta"
                      }`
                    : "relative"
                }
              >
                <div
                  className={`backface-hidden bg-midnight ${
                    folha ? "absolute inset-0 overflow-hidden" : ""
                  }`}
                >
                  {/* O conteúdo fica no ponto em que a pessoa estava lendo, sem transform. */}
                  <div
                    style={
                      folha
                        ? { position: "absolute", top: deslocamento.current, left: 0, right: 0 }
                        : undefined
                    }
                  >
                    {conteudo}
                  </div>
                </div>
                {folha && (
                  <>
                    <div
                      aria-hidden="true"
                      className="verso-folha shadow-storybook absolute inset-0 [transform:rotateY(180deg)] backface-hidden"
                    />
                    <div
                      aria-hidden="true"
                      className="dobra-folha pointer-events-none absolute inset-0"
                    />
                    <div
                      aria-hidden="true"
                      className="borda-folha pointer-events-none absolute inset-y-0 right-0 w-2"
                    />
                  </>
                )}
              </div>
            );
          })}
        </main>
        <footer
          className={`bg-midnight-deep px-4 pt-10 pb-28 text-center ${ultima ? "" : "hidden"}`}
        >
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
              <span
                className={`truncate text-base italic transition-[filter,opacity] duration-500 ease-out select-none ${
                  anteriorConhecido ? "opacity-100" : "opacity-55 blur-[5px]"
                }`}
              >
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
              <span
                className={`truncate text-base italic transition-[filter,opacity] duration-500 ease-out select-none ${
                  proximoConhecido ? "opacity-100" : "opacity-55 blur-[5px]"
                }`}
              >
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
