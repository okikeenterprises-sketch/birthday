import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useState } from "react";

function megaBlast() {
  const colors = ["#22d3ee", "#f472b6", "#a3ff5a", "#ffd166", "#a78bfa"];
  const duration = 2500;
  const end = Date.now() + duration;
  (function frame() {
    confetti({ particleCount: 6, angle: 60, spread: 80, origin: { x: 0 }, colors });
    confetti({ particleCount: 6, angle: 120, spread: 80, origin: { x: 1 }, colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
  confetti({
    particleCount: 200,
    spread: 160,
    startVelocity: 45,
    origin: { y: 0.6 },
    colors,
  });
}

export function MakeAWish() {
  const [wished, setWished] = useState(false);

  return (
    <section id="wish" className="relative py-40 px-4">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground"
        >
          // final step
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-4 text-5xl font-black uppercase tracking-tight sm:text-7xl"
        >
          Make <span className="holo-text">a wish</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-4 max-w-xl text-muted-foreground"
        >
          Click the button. It signs your wish to the mainnet of vibes.
          Gas fees waived (today only).
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            setWished(true);
            megaBlast();
          }}
          className="relative mt-10 overflow-hidden rounded-full px-12 py-5 font-mono text-base font-bold uppercase tracking-widest text-background"
          style={{
            background:
              "linear-gradient(120deg, oklch(0.85 0.18 200), oklch(0.72 0.27 330), oklch(0.9 0.22 140))",
            backgroundSize: "200% 200%",
            boxShadow: "var(--shadow-glow)",
          }}
        >
          <motion.span
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, oklch(0.85 0.18 200), oklch(0.72 0.27 330), oklch(0.9 0.22 140))",
              backgroundSize: "200% 200%",
            }}
          />
          <span className="relative">
            {wished ? "✨ wish.deployed()" : "wish --deploy --network mainnet"}
          </span>
        </motion.button>

        <AnimatePresence>
          {wished && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-12 rounded-2xl border border-border/60 bg-card/60 px-8 py-6 backdrop-blur-xl"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              <p className="font-mono text-xs text-neon-lime">
                ✔ tx confirmed in block #{Math.floor(Math.random() * 999999)}
              </p>
              <p className="mt-3 text-2xl font-bold sm:text-3xl">
                🎉 Wish deployed. Have the best year ever, Rizz.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}