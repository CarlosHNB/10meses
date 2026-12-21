import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Pause, Play } from "lucide-react";
import gramophone from "@/assets/gramophone.jpg";
import { discos, estantes, type Disco } from "@/data/memories";
import { andamento, emSegundos, inicioDoToque } from "@/lib/refrao";
import { withBase } from "@/lib/utils";
import { ChapterHeading } from "./ChapterHeading";

/** A cor do selo de cada disco, só isso fica no componente. */
const rotulos: Record<Disco["artista"], string> = {
  CNCO: "bg-velvet text-parchment",
  "One Direction": "bg-gold text-midnight-deep",
};

function rotuloDe(artista: Disco["artista"]) {
  return rotulos[artista] ?? "bg-velvet text-parchment";
}

function trecho(disco: Disco): [number, number] {
  return [emSegundos(disco.refrao[0]), emSegundos(disco.refrao[1])];
}

/** Volume do refrão na vitrola: mais baixo que o arquivo original. */
const volumeDoRefrao = 0.35;

/** Segundos de subida no começo do refrão e de descida no fim. */
const entrada = 1.8;
const esmaecer = 1.5;

const notas = [
  { sinal: "♪", lugar: "top-[30%] left-[58%]", atraso: "0s" },
  { sinal: "♫", lugar: "top-[22%] left-[68%]", atraso: "1.4s" },
  { sinal: "♪", lugar: "top-[36%] left-[72%]", atraso: "2.8s" },
];

export function Gramophone({ ativa }: { ativa: boolean }) {
  const [atual, setAtual] = useState<Disco | undefined>(discos[0]);
  const [tocando, setTocando] = useState(false);
  const [semArquivo, setSemArquivo] = useState(false);
  const [progresso, setProgresso] = useState(0);
  const audio = useRef<HTMLAudioElement>(null);
  const aoCarregar = useRef<(() => void) | null>(null);
  const saidaRef = useRef<number | null>(null);
  const relogioSaida = useRef<number | null>(null);
  const saindo = useRef(false);

  /** Abaixa o volume antes de pausar, para a música não cortar seca ao trocar de página. */
  const desvanecer = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (saidaRef.current) cancelAnimationFrame(saidaRef.current);
    if (relogioSaida.current) window.clearTimeout(relogioSaida.current);
    saidaRef.current = null;
    relogioSaida.current = null;
    if (a.paused) {
      saindo.current = false;
      return;
    }
    saindo.current = true;
    const de = a.volume;
    const inicio = performance.now();
    const duracao = 1600;
    let encerrado = false;
    const encerrar = () => {
      if (encerrado) return;
      encerrado = true;
      if (saidaRef.current) cancelAnimationFrame(saidaRef.current);
      if (relogioSaida.current) window.clearTimeout(relogioSaida.current);
      saidaRef.current = null;
      relogioSaida.current = null;
      saindo.current = false;
      a.volume = 0;
      a.pause();
    };
    const passo = (agora: number) => {
      const p = Math.min(1, Math.max(0, (agora - inicio) / duracao));
      const suave = p * p * (3 - 2 * p);
      a.volume = de * (1 - suave);
      if (p < 1) saidaRef.current = requestAnimationFrame(passo);
      else encerrar();
    };
    saidaRef.current = requestAnimationFrame(passo);
    relogioSaida.current = window.setTimeout(encerrar, duracao + 90);
  }, []);

  // Leaving the chapter (or closing the book) lets the chorus fade out before pausing.
  useEffect(() => {
    if (!ativa) desvanecer();
  }, [ativa, desvanecer]);

  useEffect(() => {
    return () => {
      if (saidaRef.current) cancelAnimationFrame(saidaRef.current);
      if (relogioSaida.current) window.clearTimeout(relogioSaida.current);
    };
  }, []);

  const tocar = (disco: Disco) => {
    const a = audio.current;
    if (!a) return;
    if (saidaRef.current) cancelAnimationFrame(saidaRef.current);
    if (relogioSaida.current) window.clearTimeout(relogioSaida.current);
    saidaRef.current = null;
    relogioSaida.current = null;
    saindo.current = false;
    const [inicio, fim] = trecho(disco);
    setSemArquivo(false);
    if (aoCarregar.current) a.removeEventListener("loadedmetadata", aoCarregar.current);
    const comecar = () => {
      a.currentTime = inicioDoToque(a.currentTime, inicio, fim);
      a.volume = 0;
      void a.play().catch(() => {});
    };
    if (a.dataset["disco"] !== disco.id || a.readyState < 1) {
      a.dataset["disco"] = disco.id;
      setProgresso(0);
      aoCarregar.current = comecar;
      a.addEventListener("loadedmetadata", comecar, { once: true });
      a.src = withBase(disco.arquivo);
      a.load();
    } else {
      comecar();
    }
  };

  const acompanhar = () => {
    const a = audio.current;
    if (!a || !atual) return;
    const [inicio, fim] = trecho(atual);
    if (!saindo.current && !a.paused) {
      if (a.currentTime >= fim) {
        a.volume = 0;
        a.pause();
        a.currentTime = inicio;
        setProgresso(0);
        return;
      }
      const subindo = Math.min(1, Math.max(0, (a.currentTime - inicio) / entrada));
      const descendo = Math.min(1, Math.max(0, (fim - a.currentTime) / esmaecer));
      a.volume = volumeDoRefrao * Math.min(subindo, descendo);
    }
    setProgresso(andamento(a.currentTime, inicio, fim));
  };

  return (
    <section
      id="vitrola"
      className="paper relative scroll-mt-16 px-4 pt-28 pb-20 text-ink sm:px-8 sm:pt-40 sm:pb-28"
    >
      <audio
        ref={audio}
        preload="none"
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
        onEnded={() => setProgresso(0)}
        onTimeUpdate={acompanhar}
        onError={() => {
          setTocando(false);
          setSemArquivo(true);
        }}
      />
      <ChapterHeading
        numero="III"
        titulo="A Vitrola das Nossas Músicas"
        texto="Puxe um disco da estante e a agulha desce sozinha."
        tone="paper"
      />

      <div className="mx-auto mt-10 grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <img
            src={gramophone}
            alt="Vitrola antiga pintada, com corneta dourada e um ramo de azevinho"
            width={1024}
            height={1024}
            loading="lazy"
            className="vignette size-full mix-blend-multiply"
          />
          {notas.map((n) => (
            <span
              key={n.atraso}
              aria-hidden="true"
              style={{ animationDelay: n.atraso }}
              className={`absolute font-serif text-4xl text-velvet ${tocando ? "float-note" : "opacity-0"} ${n.lugar}`}
            >
              {n.sinal}
            </span>
          ))}
        </motion.div>

        {atual && (
          <div className="grid items-center gap-8 border-t border-velvet/25 pt-8 sm:grid-cols-[auto_minmax(0,1fr)]">
            <div className="relative mx-auto size-56 sm:size-64">
              <AnimatePresence mode="wait">
                <motion.div
                  key={atual.id}
                  initial={{ x: 140, rotate: -90, opacity: 0 }}
                  animate={{ x: 0, rotate: 0, opacity: 1 }}
                  exit={{ x: -70, opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="size-full"
                >
                  <div
                    style={{ animationPlayState: tocando ? "running" : "paused" }}
                    className="vinyl-grooves spin-record flex size-full items-center justify-center rounded-full shadow-storybook"
                  >
                    <span
                      className={`flex size-[38%] items-center justify-center rounded-full ${rotuloDe(atual.artista)}`}
                    >
                      <span className="size-2 rounded-full bg-parchment" />
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ rotate: tocando ? 24 : -8 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -top-3 right-0 h-[70%] w-1.5 origin-top rounded-full bg-gold shadow-storybook"
              >
                <span className="absolute -bottom-1 -left-1.5 h-6 w-4.5 rounded-xs bg-velvet-deep" />
              </motion.span>
              <span
                aria-hidden="true"
                className="absolute -top-6 -right-2.5 size-6 rounded-full bg-gold-soft ring-2 ring-gold"
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={atual.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="min-w-0"
              >
                <p className="text-sm font-semibold tracking-[0.3em] text-velvet uppercase">
                  {tocando ? "Tocando agora" : "Na vitrola"} · {atual.artista}
                </p>
                <h3 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
                  {atual.musica}
                </h3>
                <p className="mt-3 font-script text-3xl leading-snug text-velvet">
                  {atual.dedicatoria}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-5 h-1 overflow-hidden rounded-full bg-velvet/15"
                >
                  <div
                    style={{ scale: `${progresso} 1` }}
                    className="h-full origin-left bg-velvet transition-[scale] duration-300 ease-linear"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => (tocando ? audio.current?.pause() : tocar(atual))}
                  className="mt-5 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-velvet px-6 font-display text-lg text-parchment transition-colors hover:bg-velvet-deep"
                >
                  {tocando ? (
                    <Pause aria-hidden="true" className="size-4 fill-current" />
                  ) : (
                    <Play aria-hidden="true" className="size-4 fill-current" />
                  )}
                  {tocando ? "Pausar" : "Tocar o refrão"}
                </button>
                {semArquivo && (
                  <p role="status" className="mt-3 text-base text-ink-soft italic">
                    Esta música ainda não foi colocada no livro.
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>

      <div className="mx-auto mt-16 grid max-w-4xl gap-12 md:grid-cols-2 md:gap-12">
        {estantes.map((estante) => (
          <div key={estante.artista}>
            <h3 className="font-display text-3xl text-ink">{estante.artista}</h3>
            <p className="text-base text-ink-soft italic">{estante.nota}</p>
            <ul className="mt-12 grid grid-cols-3 gap-3 border-b-4 border-velvet-deep/50 pb-3">
              {discos
                .filter((d) => d.artista === estante.artista)
                .map((d) => {
                  const ativo = atual?.id === d.id;
                  return (
                    <li key={d.id}>
                      <motion.button
                        type="button"
                        onClick={() => {
                          setAtual(d);
                          tocar(d);
                        }}
                        aria-pressed={ativo}
                        aria-label={`Tocar ${d.musica}, de ${d.artista}`}
                        whileHover={{ y: -6, rotate: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative block aspect-square w-full cursor-pointer"
                      >
                        <span
                          aria-hidden="true"
                          className={`vinyl-grooves absolute inset-x-2 top-0 aspect-square rounded-full transition-transform duration-500 ${ativo ? "-translate-y-[45%]" : "group-hover:-translate-y-1/4"}`}
                        />
                        <span
                          className={`relative flex size-full items-end overflow-hidden rounded-xs p-2 text-left font-display text-sm leading-tight shadow-storybook ${rotuloDe(estante.artista)} ${ativo ? "ring-2 ring-ink" : ""}`}
                        >
                          <span className="line-clamp-4">{d.musica}</span>
                        </span>
                      </motion.button>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
