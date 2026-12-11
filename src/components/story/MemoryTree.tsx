import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import tree from "@/assets/tree.jpg";
import { meses, type Mes } from "@/data/memories";
import { withBase } from "@/lib/utils";
import { ChapterHeading } from "./ChapterHeading";

const ilustracoes = import.meta.glob<string>("../../assets/months/*.jpg", {
  eager: true,
  import: "default",
});

function imagemDoMes(mes: Mes): string | undefined {
  if (mes.foto) return withBase(mes.foto);
  const nome = `month-${String(mes.numero).padStart(2, "0")}.jpg`;
  const chave = Object.keys(ilustracoes).find((k) => k.endsWith(nome));
  return chave ? ilustracoes[chave] : undefined;
}

/** Where each ornament hangs on the painted tree (% of the picture), month 1 at the foot, 10 by the star. */
const lugares = [
  { x: 36, y: 71 },
  { x: 64, y: 72 },
  { x: 50, y: 66 },
  { x: 38, y: 58 },
  { x: 62, y: 56.5 },
  { x: 45, y: 45.5 },
  { x: 58, y: 44 },
  { x: 46, y: 33.5 },
  { x: 55, y: 31.5 },
  { x: 50, y: 22 },
];

const esmaltes = [
  {
    fundo:
      "radial-gradient(circle at 34% 30%, var(--gold-soft) 0 7%, transparent 24%), radial-gradient(circle at 42% 38%, var(--velvet), var(--velvet-deep))",
    texto: "text-parchment",
  },
  {
    fundo:
      "radial-gradient(circle at 34% 30%, var(--parchment) 0 7%, transparent 26%), radial-gradient(circle at 42% 38%, var(--gold-soft), var(--gold))",
    texto: "text-midnight-deep",
  },
  {
    fundo: "radial-gradient(circle at 42% 38%, var(--parchment), var(--parchment-shade))",
    texto: "text-velvet",
  },
];

export function MemoryTree() {
  const [aberto, setAberto] = useState<number | null>(null);
  /** Ornaments already opened: they stay lit, and the star grows brighter with each one. */
  const [vistos, setVistos] = useState<number[]>([]);
  const mes = aberto === null ? undefined : meses[aberto];
  const imagem = mes ? imagemDoMes(mes) : undefined;
  const completo = vistos.length === meses.length;

  const abrir = (i: number) => {
    setAberto(i);
    setVistos((v) => (v.includes(i) ? v : [...v, i]));
  };
  const ir = (passo: number) => {
    if (aberto !== null) abrir((aberto + passo + meses.length) % meses.length);
  };

  return (
    <section
      id="arvore"
      className="night relative scroll-mt-16 px-4 pt-32 pb-20 sm:px-8 sm:pt-44 sm:pb-28"
    >
      <ChapterHeading
        numero="I"
        titulo="A Árvore dos Dez Meses"
        texto="Cada enfeite guarda um mês nosso. Acenda os dez e veja a estrela brilhar."
      />

      <div className="mx-auto mt-12 grid max-w-6xl items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
        <div className="order-2 lg:sticky lg:top-24 lg:order-1">
          <p aria-live="polite" className="font-display text-2xl text-parchment/70">
            <span className="text-4xl text-gold tabular-nums">{vistos.length}</span> de{" "}
            {meses.length} lembranças acesas
          </p>
          <div className="mt-3 h-px bg-gold/20">
            <motion.div
              animate={{ scaleX: vistos.length / meses.length }}
              initial={{ scaleX: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="h-px origin-left bg-gold shadow-glow"
            />
          </div>
          <ol className="mt-2 divide-y divide-gold/15">
            {meses.map((m, i) => {
              const visto = vistos.includes(i);
              return (
                <li key={m.numero}>
                  <button
                    type="button"
                    onClick={() => abrir(i)}
                    className="group grid w-full cursor-pointer grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-3 py-3 text-left"
                  >
                    <span
                      className={`font-display text-xl tabular-nums transition-colors ${visto ? "text-gold" : "text-parchment/35"}`}
                    >
                      {String(m.numero).padStart(2, "0")}
                    </span>
                    <span
                      className={`min-w-0 truncate font-display text-xl transition-colors group-hover:text-gold ${visto ? "text-parchment" : "text-parchment/45"}`}
                    >
                      {visto ? m.titulo : "lembrança por acender"}
                    </span>
                    <span className="text-base text-parchment/60 italic">{m.mes}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <AnimatePresence>
            {completo && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 font-script text-3xl text-gold"
              >
                A estrela acendeu, igual meu coração quando você entrou nele.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="relative order-1 mx-auto aspect-[3/4] w-full max-w-xl lg:order-2">
          <img
            src={tree}
            alt="Árvore de Natal pintada, com uma estrela dourada no topo"
            width={1104}
            height={1472}
            loading="lazy"
            className="vignette size-full object-cover"
          />
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: completo ? [0.7, 1, 0.7] : 0.12 + (0.5 * vistos.length) / meses.length,
              scale: completo ? [1, 1.25, 1] : 1,
            }}
            transition={completo ? { duration: 2.4, repeat: Infinity } : { duration: 0.8 }}
            className="pointer-events-none absolute top-[11%] left-1/2 -ml-[20%] size-[40%] -translate-y-1/2 rounded-full bg-radial from-gold-soft via-gold/40 to-transparent to-70% mix-blend-screen"
          />
          {meses.map((m, i) => {
            const lugar = lugares[i % lugares.length]!;
            const esmalte = esmaltes[i % esmaltes.length]!;
            const visto = vistos.includes(i);
            return (
              <motion.button
                key={m.numero}
                type="button"
                onClick={() => abrir(i)}
                aria-label={`Mês ${m.numero}: ${m.mes}`}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.09, type: "spring", stiffness: 220, damping: 14 }}
                whileHover={{ scale: 1.18 }}
                whileTap={{ scale: 0.92 }}
                style={{ left: `${lugar.x}%`, top: `${lugar.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full"
              >
                <span className="sway block" style={{ animationDelay: `${i * -0.47}s` }}>
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 left-1/2 h-2.5 w-3 -translate-x-1/2 rounded-t-sm bg-gold"
                  />
                  <span
                    style={{ background: esmalte.fundo }}
                    className={`flex size-11 items-center justify-center rounded-full font-display text-lg ring-1 transition-shadow group-hover:shadow-glow sm:size-14 sm:text-2xl ${esmalte.texto} ${visto ? "shadow-glow ring-gold" : "shadow-storybook ring-gold/60"}`}
                  >
                    {m.numero}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <Dialog.Root open={mes !== undefined} onOpenChange={(o) => !o && setAberto(null)}>
        <AnimatePresence>
          {mes && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 bg-midnight-deep/85 backdrop-blur-sm"
                />
              </Dialog.Overlay>
              <Dialog.Content
                forceMount
                aria-describedby={undefined}
                onClick={(e) => e.target === e.currentTarget && setAberto(null)}
                className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4 outline-hidden"
              >
                <motion.div
                  key={mes.numero}
                  initial={{ opacity: 0, scale: 0.6, rotate: -8, y: 60 }}
                  animate={{ opacity: 1, scale: 1, rotate: -1.5, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 40 }}
                  transition={{ type: "spring", stiffness: 180, damping: 18 }}
                  className="paper relative w-full max-w-md rounded-sm p-5 pb-6 text-ink shadow-storybook sm:grid sm:max-w-2xl sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-7 sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-2 bg-gold-soft/80 shadow-xs"
                  />
                  {imagem && (
                    <div className="mx-auto w-fit bg-linear-to-br from-gold-soft via-gold to-gold-soft p-1.5 shadow-storybook">
                      <div className="bg-velvet-deep p-px">
                        <div className="relative bg-parchment p-2.5 sm:p-3">
                          {(
                            [
                              "top-1 left-1 border-t border-l",
                              "top-1 right-1 border-t border-r",
                              "bottom-1 left-1 border-b border-l",
                              "right-1 bottom-1 border-r border-b",
                            ] as const
                          ).map((canto) => (
                            <span
                              key={canto}
                              aria-hidden="true"
                              className={`absolute size-3 border-gold ${canto}`}
                            />
                          ))}
                          {/* The whole photo always shows: it shrinks to fit, never crops. */}
                          <img
                            src={imagem}
                            alt={
                              mes.foto ? `Nossa foto de ${mes.mes}` : `Ilustração: ${mes.titulo}`
                            }
                            className="block h-auto max-h-[50dvh] w-auto max-w-full ring-1 ring-ink/20 sm:max-h-[64dvh]"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="mt-4 text-sm font-semibold tracking-[0.3em] text-velvet uppercase sm:mt-0">
                      Mês {mes.numero} · {mes.mes}
                    </p>
                    <Dialog.Title className="mt-1 font-display text-3xl leading-tight text-ink">
                      {mes.titulo}
                    </Dialog.Title>
                    <p className="mt-2 font-script text-3xl leading-snug text-ink-soft">
                      {mes.legenda}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => ir(-1)}
                        className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-ink-soft transition-colors hover:bg-velvet/10 hover:text-velvet"
                      >
                        <ChevronLeft aria-hidden="true" className="size-5" /> Anterior
                      </button>
                      <button
                        type="button"
                        onClick={() => ir(1)}
                        className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-ink-soft transition-colors hover:bg-velvet/10 hover:text-velvet"
                      >
                        Próximo <ChevronRight aria-hidden="true" className="size-5" />
                      </button>
                    </div>
                  </div>

                  <Dialog.Close
                    aria-label="Fechar lembrança"
                    className="absolute -top-3 -right-3 flex size-11 items-center justify-center rounded-full bg-velvet text-parchment shadow-storybook transition-transform hover:scale-110"
                  >
                    <X aria-hidden="true" className="size-5" />
                  </Dialog.Close>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </section>
  );
}
