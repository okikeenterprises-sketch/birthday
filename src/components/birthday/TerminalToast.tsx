import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const LINES = [
  { text: "$ rizz --celebrate --year=this", delay: 0 },
  { text: "✔ Compiling good vibes...", delay: 800 },
  { text: "✔ Resolving 100% of dependencies on awesomeness", delay: 1600 },
  { text: "✔ Deploying cake to mainnet...", delay: 2400 },
  { text: "✔ Smart contract signed: birthdayWishes()", delay: 3200 },
  { text: "✔ kubectl apply -f happiness.yaml", delay: 4000 },
  { text: "", delay: 4400 },
  { text: "🎉 Birthday shipped successfully in 0.42s", delay: 4600 },
];

export function TerminalToast() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timers = LINES.map((l, i) =>
      setTimeout(() => setShown((s) => Math.max(s, i + 1)), l.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  return (
    <section className="relative py-32 px-4">
      <div ref={ref} className="mx-auto max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground"
        >
          // deployment log
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="overflow-hidden rounded-2xl border border-border/60 bg-card/60 backdrop-blur-xl"
          style={{ boxShadow: "var(--shadow-glow)" }}
        >
          <div className="flex items-center gap-2 border-b border-border/50 bg-background/40 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-xs text-muted-foreground">
              rizz@bender ~ %  npm run birthday
            </span>
          </div>
          <div className="min-h-[280px] p-6 font-mono text-sm leading-relaxed sm:text-base">
            {LINES.slice(0, shown).map((line, i) => (
              <div
                key={i}
                className={
                  line.text.startsWith("✔")
                    ? "text-neon-lime"
                    : line.text.startsWith("🎉")
                      ? "mt-2 text-neon-magenta"
                      : line.text.startsWith("$")
                        ? "text-neon-cyan"
                        : "text-foreground"
                }
              >
                {line.text || "\u00A0"}
              </div>
            ))}
            {shown < LINES.length && (
              <span className="inline-block h-4 w-2 animate-pulse bg-neon-cyan align-middle" />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}