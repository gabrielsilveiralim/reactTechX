import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Animacao de entrada do portfolio.
 * @author Gabriel
 * @example <LoadingLineReveal />
 */
export default function LoadingLineReveal() {
  const reducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(true);
  const [revealing, setRevealing] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const revealTimer = setTimeout(() => {
      setRevealing(true);
    }, 1400);

    const finishTimer = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = previousOverflow;
    }, 2400);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(finishTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  const transition = {
    duration: 0.9,
    ease: [0.76, 0, 0.24, 1],
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div aria-hidden="true"
          className="fixed inset-0 z-[100] overflow-hidden">
          <motion.div className="absolute inset-x-0 top-0 h-1/2 bg-white"
            animate={{ y: revealing ? "-101%" : "0%" }}
            transition={transition} />

          <motion.div className="absolute inset-x-0 bottom-0 h-1/2 bg-white"
            animate={{ y: revealing ? "101%" : "0%" }}
            transition={transition} />

          <motion.div className="absolute inset-0 flex flex-col items-center justify-center"
            initial={{ 
              opacity: 0,
              y: 12
             }}
            animate={{
              opacity: revealing ? 0 : 1,
              y: revealing ? -12 : 0,
            }} transition={{ duration: 0.35 }}>
            <span className="text-5xl sm:text-7xl font-bold tracking-[-0.09em] text-black">
              GL
            </span>

            <div className="mt-6 h-px w-24 sm:w-32 bg-black/10">
              <motion.div className="h-full origin-left bg-black"
                initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                transition={{
                  duration: 1.2,
                  ease: "easeInOut",
                }} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
