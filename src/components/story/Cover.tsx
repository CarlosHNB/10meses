import { useEffect, useRef, useState } from "react";
import { motion, useSpring } from "motion/react";
import { BookOpen, ChevronRight, Star } from "lucide-react";
import scene from "@/assets/scene-village.jpg";
import { casal } from "@/data/memories";
import { Snowfall } from "@/components/story/Snowfall";
import { tempoJuntos, type Tempo } from "@/lib/tempo";

const ease = [0.22, 1, 0.36, 1] as const;

const rise = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.3 + i * 0.25, duration: 1.1, ease },
});

/** Live count of the time together; starts on the visitor's clock, after the page loads. */
function Relogio() {
  const [t, setT] = useState<Tempo | null>(null);
  useEffect(() => {
    const inicio = new Date(`${casal.inicioISO}T00:00:00`);
    const bater = () => setT(tempoJuntos(inicio, new Date()));
    bater();
    const id = window.setInterval(bater, 1000);
    return () => window.clearInterval(id);
  }, []);

  const casas: [string, number | undefined][] = [
    ["dias", t?.dias],
    ["horas", t?.horas],
    ["min", t?.minutos],
    ["seg", t?.segundos],
  ];
  return (
    <div
      role="timer"
      aria-label="Tempo juntos"
      className="flex items-stretch divide-x divide-gold/30 border-y border-gold/50 bg-midnight-deep/55 backdrop-blur-xs"
    >
      {casas.map(([nome, valor]) => (
        <div key={nome} className="px-4 py-2 sm:px-6">
          <p className="font-display text-3xl leading-none text-gold tabular-nums sm:text-4xl">
            {valor === undefined ? "–" : String(valor).padStart(2, "0")}
          </p>
          <p className="mt-1 text-xs tracking-[0.25em] text-parchment/80 uppercase">{nome}</p>
        </div>
      ))}
    </div>
  );
}

export type Fase = "fechado" | "abrindo" | "dedicatoria" | "virando" | "aberto";

const virar = [0.6, 0, 0.3, 1] as const;

/**
 * The closed book. It fills the screen until "Abrir o livro": the cover turns
 * on its left hinge and the dedication page stays open until "Próxima página",
 * which turns it too and shows the chapters underneath.
 */
export function Cover({
  fase,
  voltando,
  onAbrir,
  onDedicatoria,
  onVirar,
  onAberto,
}: {
  fase: Fase;
  voltando: boolean;
  onAbrir: () => void;
  onDedicatoria: () => void;
  onVirar: () => void;
  onAberto: () => void;
}) {
  const [a, b] = casal.nomes;
  const virada = fase !== "fechado"; // the cover has been turned
  const lendo = fase === "dedicatoria";
  const virando = fase === "virando"; // the dedication page is turning
  const proxima = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (lendo) proxima.current?.focus({ preventScroll: true });
  }, [lendo]);
  const olhar = useSpring(0, { stiffness: 40, damping: 18 });

  return (
    <motion.section
      id="capa"
      aria-label="Capa do livro"
      initial={voltando ? { opacity: 0 } : false}
      animate={{ opacity: virando ? 0 : 1 }}
      transition={virando ? { delay: 1.2, duration: 0.25 } : { duration: 0.7 }}
      onAnimationComplete={() => {
        if (virando) onAberto();
      }}
      onPointerMove={(e) => olhar.set((e.clientX / window.innerWidth - 0.5) * -28)}
      className={`fixed inset-0 z-50 overflow-hidden [perspective:2400px] ${virando ? "pointer-events-none" : ""}`}
    >
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: virando ? 0 : 1 }}
        transition={virando ? { delay: 0.05, duration: 1 } : { duration: 0 }}
        className="absolute inset-0 bg-midnight-deep"
      />

      <motion.div
        initial={false}
        // Recuo por layout em vez de `scale`: encolher com transform faz o
        // navegador rasterizar o texto e depois reduzi-lo, e a página da
        // dedicatória fica borrada. Com inset a página é desenhada no tamanho
        // final, sem resample.
        animate={{
          top: virada ? "3.5%" : "0%",
          right: virada ? "3.5%" : "0%",
          bottom: virada ? "3.5%" : "0%",
          left: virada ? "3.5%" : "0%",
        }}
        transition={{ duration: 0.7, ease }}
        className="preserve-3d absolute"
      >
        {/* Folha de rosto: the page under the cover, read and then turned. */}
        <motion.div
          inert={!lendo}
          initial={false}
          animate={{ rotateY: virando ? -104 : 0 }}
          transition={virando ? { duration: 1.2, ease: virar } : { duration: 0 }}
          className="paper absolute inset-0 flex origin-left flex-col items-center justify-center overflow-hidden rounded-r-md px-8 text-center text-ink shadow-storybook"
        >
          <div className="pointer-events-none absolute inset-4 border border-gold/60 sm:inset-8" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-ink/25 to-transparent" />
          <Star className="size-5 fill-current text-gold" />
          <p className="mt-6 font-script text-6xl text-velvet sm:text-8xl">
            {casal.dedicacao.para}
          </p>
          <p className="mt-5 max-w-md text-xl text-ink-soft italic sm:text-2xl">
            {casal.dedicatoria}
          </p>
          <p className="mt-6 font-script text-3xl text-ink sm:text-4xl">
            {casal.dedicacao.assinatura}
          </p>
          <motion.button
            ref={proxima}
            type="button"
            onClick={onVirar}
            initial={false}
            animate={{ opacity: lendo ? 1 : 0, y: lendo ? 0 : 12 }}
            transition={{ duration: 0.6, ease }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="relative mt-12 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-velvet/50 bg-velvet px-7 py-3 font-display text-xl text-parchment shadow-storybook"
          >
            Próxima página
            <ChevronRight aria-hidden="true" className="size-5" />
          </motion.button>
        </motion.div>

        {/* Capa: turned first. */}
        <motion.div
          initial={false}
          inert={virada}
          animate={{ rotateY: virada ? -104 : 0 }}
          transition={virada ? { delay: 0.4, duration: 1.35, ease: virar } : { duration: 0 }}
          onAnimationComplete={() => {
            if (fase === "abrindo") onDedicatoria();
          }}
          className={`absolute inset-0 isolate origin-left overflow-hidden ${virada ? "pointer-events-none" : ""}`}
        >
          <motion.div
            initial={{ scale: 1.2 }}
            animate={{ scale: 1.07 }}
            transition={{ duration: 6, ease: "easeOut" }}
            className="absolute inset-0 -z-20"
          >
            <motion.img
              src={scene}
              alt="Praça nevada de conto de fadas com a Torre Eiffel, lanternas espanholas e um ônibus londrino"
              fetchPriority="high"
              width={1792}
              height={1008}
              style={{ x: olhar }}
              className="size-full object-cover"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-b from-midnight-deep/75 via-midnight-deep/15 to-midnight"
          />
          {/* Lombada e sombra da capa enquanto ela vira. */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ opacity: virada ? 1 : 0 }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none absolute inset-0 z-10"
          >
            <div className="absolute inset-y-0 left-0 w-3 bg-linear-to-r from-gold to-gold-soft sm:w-4" />
            <div className="absolute inset-y-0 left-3 w-10 bg-linear-to-r from-midnight-deep/70 to-transparent sm:left-4" />
            <div className="absolute inset-0 border-2 border-gold/50" />
          </motion.div>
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ opacity: virada ? 0.55 : 0 }}
            transition={virada ? { delay: 0.4, duration: 1.35 } : { duration: 0 }}
            className="pointer-events-none absolute inset-0 z-10 bg-midnight-deep"
          />

          <div className="h-full overflow-y-auto">
            <div className="mx-auto flex min-h-full w-full max-w-5xl flex-col items-center px-5 pt-14 pb-10 text-center sm:pt-20 sm:pb-14">
              <motion.p
                {...rise(0)}
                className="text-sm font-semibold tracking-[0.35em] text-gold uppercase"
              >
                Era uma vez, em {casal.inicio}
              </motion.p>
              <h1 className="mt-5 font-display text-5xl leading-[1.05] text-parchment drop-shadow-[0_4px_24px_var(--midnight-deep)] sm:text-7xl md:text-8xl">
                {casal.titulo.split(" ").map((palavra, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 46, rotate: -6, filter: "blur(14px)" }}
                    animate={{ opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" }}
                    transition={{ delay: 0.5 + i * 0.16, duration: 1.2, ease }}
                    className={`inline-block ${palavra === "&" ? "text-gold" : ""}`}
                  >
                    {palavra}&nbsp;
                  </motion.span>
                ))}
              </h1>
              <motion.p
                {...rise(5)}
                className="mt-4 font-script text-4xl text-gold-soft drop-shadow-[0_2px_12px_var(--midnight-deep)] sm:text-5xl"
              >
                {a} &amp; {b}
              </motion.p>
              <motion.p {...rise(6)} className="mt-2 text-xl text-parchment italic">
                {casal.subtitulo}
              </motion.p>

              <motion.div {...rise(7)} className="mt-auto pt-10">
                <p className="mb-2 font-script text-2xl text-gold-soft">juntos há</p>
                <Relogio />
              </motion.div>

              <motion.button
                {...rise(8)}
                type="button"
                onClick={onAbrir}
                disabled={virada}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full border border-gold/60 bg-midnight-deep/70 px-7 py-3 font-display text-xl text-gold shadow-glow backdrop-blur-sm"
              >
                <BookOpen aria-hidden="true" className="size-5" />
                Abrir o livro
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
      <Snowfall />
    </motion.section>
  );
}
