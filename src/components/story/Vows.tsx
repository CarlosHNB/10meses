import { motion, useScroll, useTransform } from "motion/react";
import { casal } from "@/data/memories";

/**
 * A velvet ribbon across the page: the same vow in four languages, pulled
 * sideways by the scroll. It rides along under the top bar for about two
 * turns of the mouse wheel, then fades away.
 */
export function Vows() {
  const { scrollY } = useScroll();
  const ida = useTransform(scrollY, [0, 320], ["0%", "-10%"]);
  const volta = useTransform(scrollY, [0, 320], ["-10%", "0%"]);
  // One wheel notch is about 100px: fully there for two, gone soon after.
  const some = useTransform(scrollY, [190, 290], [1, 0]);
  const fita = Array.from({ length: 5 }, () => casal.juras).flat();

  return (
    // The track is what the ribbon sticks inside (its own height + 300px);
    // the negative margin gives the extra height back to the next section.
    <div className="pointer-events-none relative z-20 -mt-8 mb-[calc(-2rem-300px)] h-[calc(7rem+300px)] sm:h-[calc(9.5rem+300px)]">
      <motion.section
        style={{ opacity: some }}
        aria-label={casal.juras.join(", ")}
        className="sticky top-16 flex h-28 scale-105 -rotate-2 flex-col justify-center overflow-hidden bg-velvet shadow-storybook sm:top-20 sm:h-38"
      >
        <motion.p
          aria-hidden="true"
          style={{ x: ida }}
          className="flex w-max items-center gap-6 font-display text-4xl whitespace-nowrap text-parchment sm:text-6xl"
        >
          {fita.map((j, i) => (
            <span key={i} className="flex items-center gap-6">
              {j}
              <span className="text-2xl text-gold">✦</span>
            </span>
          ))}
        </motion.p>
        <motion.p
          aria-hidden="true"
          style={{ x: volta }}
          className="mt-1 flex w-max items-center gap-8 font-script text-3xl whitespace-nowrap text-gold-soft sm:text-4xl"
        >
          {fita.map((j, i) => (
            <span key={i}>{j}</span>
          ))}
        </motion.p>
      </motion.section>
    </div>
  );
}
