import { useEffect, useRef, useState, type RefObject } from "react";
import { motion } from "motion/react";
import { cartoes, casal, type Cartao } from "@/data/memories";
import { ChapterHeading } from "./ChapterHeading";

function Selo({ id }: { id: Cartao["id"] }) {
  return (
    <span className="stamp-edge block">
      <span
        className={`flex size-12 items-center justify-center ${id === "paris" ? "bg-midnight" : "bg-gold"}`}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`size-9 ${id === "madri" ? "text-velvet-deep" : "text-gold-soft"}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {id === "paris" && (
            <path d="M12 2v3M12 5c0 6-2 11-5 17M12 5c0 6 2 11 5 17M9.4 13h5.2M8 18h8M10.6 9h2.8" />
          )}
          {id === "madri" && (
            <>
              <path d="M12 20 3 10a12 12 0 0 1 18 0z" />
              <path d="M12 20 7.2 6.6M12 20V5.6M12 20l4.8-13.4" />
            </>
          )}
        </svg>
      </span>
    </span>
  );
}

const inclinacoes = [-4, 3];
const alturas = ["md:translate-y-6", "md:-translate-y-4"];

type PostalProps = {
  cartao: Cartao;
  indice: number;
  mesa: RefObject<HTMLDivElement | null>;
  arrastavel: boolean;
};

function Postal({ cartao, indice, mesa, arrastavel }: PostalProps) {
  const [virado, setVirado] = useState(false);
  /** True while a drag is under way, so letting go does not also flip the card. */
  const arrastando = useRef(false);
  const inclinacao = inclinacoes[indice % inclinacoes.length] ?? 0;
  return (
    <motion.div
      drag={arrastavel}
      dragConstraints={mesa}
      dragElastic={0.15}
      dragMomentum={false}
      onDragStart={() => {
        arrastando.current = true;
      }}
      onDragEnd={() => {
        window.setTimeout(() => {
          arrastando.current = false;
        }, 0);
      }}
      initial={{ opacity: 0, y: 80, rotate: inclinacao * 4 }}
      whileInView={{ opacity: 1, y: 0, rotate: inclinacao }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: indice * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ rotate: 0, scale: 1.03 }}
      whileDrag={{ scale: 1.06, rotate: inclinacao * -1 }}
      className={`relative [perspective:1400px] hover:z-10 md:-mx-3 ${arrastavel ? "cursor-grab active:cursor-grabbing" : ""} ${alturas[indice % alturas.length] ?? ""}`}
    >
      <button
        type="button"
        onClick={() => {
          if (!arrastando.current) setVirado((v) => !v);
        }}
        aria-pressed={virado}
        aria-label={`Cartão-postal de ${cartao.cidade}: ${virado ? "ver a frente" : "virar para ler o recado"}`}
        className="block w-full cursor-[inherit] rounded-sm text-left"
      >
        <motion.div
          animate={{ rotateY: virado ? 180 : 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="preserve-3d relative min-h-80 w-full"
        >
          {/* Frente */}
          <div className="airmail backface-hidden absolute inset-0 rounded-sm shadow-storybook">
            <div className="paper flex h-full flex-col p-5 text-ink">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold tracking-[0.3em] text-velvet uppercase">
                    {cartao.idioma}
                  </p>
                  <p className="font-display text-4xl text-ink">{cartao.cidade}</p>
                </div>
                <div className="relative shrink-0">
                  <Selo id={cartao.id} />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-5 -left-9 flex size-14 -rotate-12 items-center justify-center rounded-full border-2 border-ink-soft/50 text-center text-[0.55rem] leading-tight font-semibold tracking-widest text-ink-soft/70 uppercase"
                  >
                    {cartao.pais}
                    <br />
                    XII · 26
                  </span>
                </div>
              </div>
              <p className="mt-auto pt-10 font-script text-4xl leading-tight text-velvet">
                {cartao.frase}
              </p>
            </div>
          </div>
          {/* Verso */}
          <div className="paper backface-hidden absolute inset-0 flex [transform:rotateY(180deg)] flex-col rounded-sm p-6 text-ink shadow-storybook">
            <p className="text-xl leading-snug font-semibold text-ink">“{cartao.traducao}”</p>
            <p className="mt-3 text-lg leading-snug text-ink-soft italic">{cartao.recado}</p>
            <div className="mt-auto space-y-2 border-l border-ink-soft/30 pt-4 pl-4">
              <p className="border-b border-ink-soft/30 font-script text-2xl text-ink">
                Para {casal.nomes[1]}
              </p>
              <p className="border-b border-ink-soft/30 font-script text-2xl text-ink">
                com amor, {casal.nomes[0]}
              </p>
            </div>
          </div>
        </motion.div>
      </button>
    </motion.div>
  );
}

export function Postcards() {
  const mesa = useRef<HTMLDivElement>(null);
  /** Cards can be dragged around only with a mouse; on touch a drag must keep scrolling the page. */
  const [arrastavel, setArrastavel] = useState(false);
  useEffect(() => {
    setArrastavel(window.matchMedia("(pointer: fine)").matches);
  }, []);

  return (
    <section
      id="postais"
      className="relative scroll-mt-16 overflow-hidden bg-pine px-4 pt-28 pb-24 sm:px-8 sm:pt-40 sm:pb-36"
    >
      <ChapterHeading
        numero="II"
        titulo="Postais de Dois Invernos"
        texto="Paris e Madrid: duas cidades, duas línguas e a mesma coisa para dizer."
      />
      <p className="mx-auto mt-6 max-w-6xl text-base tracking-[0.25em] text-gold uppercase">
        {arrastavel ? "arraste pela mesa · clique para virar" : "toque para virar"}
      </p>
      <div ref={mesa} className="mx-auto mt-10 grid max-w-4xl gap-10 md:grid-cols-2 md:gap-0 md:pb-12">
        {cartoes.map((c, i) => (
          <Postal key={c.id} cartao={c} indice={i} mesa={mesa} arrastavel={arrastavel} />
        ))}
      </div>
    </section>
  );
}
