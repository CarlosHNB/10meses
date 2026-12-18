import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Star } from "lucide-react";
import { carta, casal } from "@/data/memories";
import { ChapterHeading } from "./ChapterHeading";

const ease = [0.22, 1, 0.36, 1] as const;

/** Golden sparks that fly out of the seal when it breaks. */
const faiscas = Array.from({ length: 16 }, (_, i) => {
  const angulo = (i / 16) * Math.PI * 2;
  const alcance = 110 + (i % 4) * 34;
  return { x: Math.cos(angulo) * alcance, y: Math.sin(angulo) * alcance };
});

const monograma = casal.nomes.map((n) => n.charAt(0)).join("&");

/** A thin rule broken by a small ornament, like the ones printed on old stationery. */
function Vinheta({ children }: { children: React.ReactNode }) {
  return (
    <div aria-hidden="true" className="flex items-center gap-4 text-gold">
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-gold" />
      {children}
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-gold" />
    </div>
  );
}

export function Letter() {
  const [aberta, setAberta] = useState(false);

  return (
    <section
      id="carta"
      className="night relative scroll-mt-16 px-4 pt-28 pb-24 sm:px-8 sm:pt-40 sm:pb-32"
    >
      <ChapterHeading
        numero="IV"
        titulo="A Carta"
        texto="Guardei o mais importante para o fim. Quebre o selo quando estiver pronta."
      />

      <div className="relative mx-auto mt-44 w-full max-w-lg [perspective:1400px] sm:mt-60">
        <motion.div
          aria-hidden="true"
          animate={{ opacity: aberta ? 0.55 : 0.3, scale: aberta ? 1.25 : 1 }}
          transition={{ duration: 1.4, ease }}
          className="pointer-events-none absolute -inset-x-16 -inset-y-24 -z-10 rounded-full bg-radial from-gold/50 to-transparent to-70% blur-2xl"
        />
        <motion.div
          animate={{ y: aberta ? -8 : 0, rotate: aberta ? 0 : -1.5 }}
          transition={{ duration: 0.9, ease }}
          className="relative aspect-[3/2] w-full"
        >
          {/* back of the envelope and its striped lining */}
          <div className="absolute inset-0 rounded-md bg-velvet-deep shadow-storybook" />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[60%] bg-[repeating-linear-gradient(135deg,var(--gold)_0_10px,var(--gold-soft)_10px_20px)] opacity-90 [clip-path:polygon(0_0,100%_0,50%_100%)]"
          />

          {/* the sheet that slides out once the seal breaks */}
          <motion.div
            aria-hidden="true"
            animate={{ y: aberta ? "-46%" : "0%" }}
            transition={{ delay: aberta ? 0.55 : 0, duration: 1, ease }}
            className="paper absolute inset-x-[7%] top-[6%] z-10 h-[88%] rounded-xs px-6 pt-5 shadow-md"
          >
            <p className="font-script text-2xl text-velvet sm:text-3xl">{carta.saudacao}</p>
            <div className="mt-3 space-y-2.5">
              {[92, 100, 84, 96].map((w, i) => (
                <span key={i} className="block h-px bg-ink-soft/35" style={{ width: `${w}%` }} />
              ))}
            </div>
          </motion.div>

          {/* front pocket */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 rounded-md bg-linear-to-b from-velvet to-velvet-deep [clip-path:polygon(0_0,50%_58%,100%_0,100%_100%,0_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 z-20 rounded-sm border border-gold/35 [clip-path:polygon(0_12%,50%_64%,100%_12%,100%_100%,0_100%)]"
          />
          <div className="absolute inset-x-0 bottom-[8%] z-20 text-center">
            <p className="font-script text-4xl text-gold-soft sm:text-5xl">{carta.envelope}</p>
            <p className="mt-1 text-xs tracking-[0.35em] text-gold/80 uppercase">{carta.data}</p>
          </div>

          {/* flap */}
          <motion.div
            aria-hidden="true"
            animate={{ rotateX: aberta ? 180 : 0, zIndex: aberta ? 5 : 30 }}
            transition={{ duration: 0.9, ease, zIndex: { delay: aberta ? 0.4 : 0.5 } }}
            className="absolute inset-x-0 top-0 h-[60%] origin-top bg-linear-to-b from-velvet to-velvet-deep drop-shadow-lg [clip-path:polygon(0_0,100%_0,50%_100%)]"
          />

          <AnimatePresence>
            {!aberta && (
              <motion.button
                type="button"
                onClick={() => setAberta(true)}
                aria-label="Abrir a carta"
                initial={{ scale: 0, opacity: 0 }}
                exit={{ scale: 0, rotate: 90, opacity: 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  boxShadow: [
                    "0 0 0 0 var(--gold)",
                    "0 0 26px 4px var(--gold)",
                    "0 0 0 0 var(--gold)",
                  ],
                }}
                transition={{ boxShadow: { duration: 2.6, repeat: Infinity } }}
                className="absolute top-[58%] left-1/2 z-40 -mt-9 -ml-9 flex size-[4.5rem] cursor-pointer items-center justify-center rounded-full bg-radial from-gold-soft to-gold text-velvet-deep ring-4 ring-gold-soft/50"
              >
                <span className="flex size-14 items-center justify-center rounded-full border border-velvet-deep/40">
                  <Heart aria-hidden="true" className="size-6 fill-current" />
                </span>
              </motion.button>
            )}
          </AnimatePresence>
          {aberta &&
            faiscas.map((f, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{ x: f.x, y: f.y, opacity: 0, scale: 0.2 }}
                transition={{ duration: 1.1 + (i % 3) * 0.25, ease: "easeOut" }}
                className="pointer-events-none absolute top-[58%] left-1/2 z-40 size-2 rounded-full bg-gold shadow-glow"
              />
            ))}
        </motion.div>
        {!aberta && (
          <p className="mt-6 text-center text-lg text-parchment/70 italic">toque no selo dourado</p>
        )}
      </div>

      <AnimatePresence>
        {aberta && (
          <motion.div
            initial={{ opacity: 0, y: -90, scaleY: 0.45 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -60, scaleY: 0.6 }}
            transition={{ delay: 0.9, duration: 1.1, ease }}
            className="relative mx-auto mt-12 max-w-2xl origin-top"
          >
            {/* a second sheet underneath, slightly askew */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-2 translate-y-2 rotate-[1.4deg] rounded-xs bg-parchment-shade shadow-storybook"
            />
            <article className="paper relative -rotate-[0.5deg] rounded-xs px-7 py-12 text-ink shadow-storybook sm:px-16 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-gold/70 sm:inset-5"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[1.05rem] border border-gold/30 sm:inset-[1.55rem]"
              />
              {/* the two creases left by the envelope */}
              {["33%", "66%"].map((topo) => (
                <div
                  key={topo}
                  aria-hidden="true"
                  style={{ top: topo }}
                  className="pointer-events-none absolute inset-x-0 h-6 bg-linear-to-b from-transparent via-ink/[0.06] to-transparent"
                />
              ))}

              <div className="relative">
                <Vinheta>
                  <Star className="size-4 fill-current" />
                </Vinheta>
                <p className="mt-4 text-right text-sm tracking-[0.3em] text-ink-soft uppercase">
                  {carta.data}
                </p>

                <p className="mt-6 font-script text-5xl leading-tight text-velvet sm:text-6xl">
                  {carta.saudacao}
                </p>
                <div className="mt-7 space-y-5 text-xl leading-relaxed sm:text-[1.4rem] sm:leading-[1.7]">
                  {carta.paragrafos.map((p, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 1.5 + Math.min(i, 30) * 0.09,
                        duration: 0.6,
                        ease,
                      }}
                      className={
                        i === 0
                          ? "first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.75] first-letter:text-velvet"
                          : "indent-8"
                      }
                    >
                      {p}
                    </motion.p>
                  ))}
                </div>

                <div className="mt-10">
                  <Vinheta>
                    <Heart className="size-4 fill-current text-velvet" />
                  </Vinheta>
                </div>

                {carta.despedida && (
                  <p className="mt-8 text-center font-display text-2xl text-ink sm:text-3xl">
                    {carta.despedida}
                  </p>
                )}

                <div className="mt-8 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-script text-4xl text-velvet sm:text-5xl">
                      {carta.assinatura}
                    </p>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 200 20"
                      className="mt-1 h-4 w-44 text-velvet sm:w-56"
                      fill="none"
                    >
                      <motion.path
                        d="M2 13 C 40 2, 72 20, 112 9 S 172 4, 198 11"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 4.2, duration: 1.2, ease: "easeInOut" }}
                      />
                    </svg>
                  </div>
                  <motion.div
                    aria-hidden="true"
                    initial={{ scale: 2.2, opacity: 0, rotate: -30 }}
                    animate={{ scale: 1, opacity: 1, rotate: -12 }}
                    transition={{ delay: 4.6, duration: 0.5, ease }}
                    className="flex size-20 shrink-0 items-center justify-center rounded-full bg-radial from-velvet to-velvet-deep shadow-lg ring-4 ring-velvet/30 sm:size-24"
                  >
                    <span className="flex size-[80%] items-center justify-center rounded-full border border-gold/50 font-display text-xl text-gold-soft sm:text-2xl">
                      {monograma}
                    </span>
                  </motion.div>
                </div>

                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setAberta(false)}
                    className="inline-flex min-h-11 items-center rounded-full border border-velvet/40 px-6 text-lg text-velvet italic transition-colors hover:bg-velvet hover:text-parchment"
                  >
                    Guardar a carta no envelope
                  </button>
                </div>
              </div>
            </article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
