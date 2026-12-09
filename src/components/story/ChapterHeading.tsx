import { motion } from "motion/react";

type Props = { numero: string; titulo: string; texto: string; tone?: "night" | "paper" };

const ease = [0.22, 1, 0.36, 1] as const;

/** Chapter opener set like a printed book: oversized numeral behind, title entering word by word. */
export function ChapterHeading({ numero, titulo, texto, tone = "night" }: Props) {
  const paper = tone === "paper";
  return (
    <div className="relative mx-auto max-w-6xl">
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px 0px" }}
        transition={{ duration: 1.4, ease }}
        className={`pointer-events-none absolute -top-14 -left-1 font-display text-[9rem] leading-none select-none sm:-top-24 sm:text-[15rem] ${paper ? "text-velvet/10" : "text-gold/10"}`}
      >
        {numero}
      </motion.span>
      <p
        className={`relative flex items-center gap-3 text-sm font-semibold tracking-[0.35em] uppercase ${paper ? "text-velvet" : "text-gold"}`}
      >
        <span aria-hidden="true" className={`h-px w-10 ${paper ? "bg-velvet" : "bg-gold"}`} />
        Capítulo {numero}
      </p>
      <h2
        className={`relative mt-4 max-w-4xl font-display text-5xl leading-[0.98] text-balance sm:text-7xl ${paper ? "text-ink" : "text-parchment"}`}
      >
        {titulo.split(" ").map((palavra, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 36, rotate: 5, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px 0px" }}
            transition={{ delay: i * 0.09, duration: 0.9, ease }}
            className="inline-block origin-bottom-left"
          >
            {palavra}&nbsp;
          </motion.span>
        ))}
      </h2>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px 0px" }}
        transition={{ delay: 0.45, duration: 0.9, ease }}
        className={`relative mt-5 max-w-xl text-xl italic ${paper ? "text-ink-soft" : "text-parchment/80"}`}
      >
        {texto}
      </motion.p>
    </div>
  );
}
