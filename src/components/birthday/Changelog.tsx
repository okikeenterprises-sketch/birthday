import { motion } from "framer-motion";

export function Changelog() {
  const year = new Date().getFullYear();
  return (
    <section className="relative py-32 px-4">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-2xl border border-border/60 bg-card/50 backdrop-blur-xl"
        >
          <div className="border-b border-border/50 bg-background/40 px-6 py-4">
            <p className="font-mono text-xs text-muted-foreground">CHANGELOG.md</p>
            <h2 className="mt-1 text-2xl font-bold">
              rizz-bender <span className="text-neon-cyan">v{year}.0.0</span>
              <span className="ml-2 rounded-md bg-neon-lime/20 px-2 py-0.5 font-mono text-xs text-neon-lime">
                latest
              </span>
            </h2>
          </div>
          <div className="space-y-6 p-6 font-mono text-sm leading-relaxed">
            <div>
              <p className="text-neon-lime">### ✨ Features</p>
              <ul className="mt-2 space-y-1 pl-4 text-foreground/90">
                <li>- Shipped another full trip around the sun (no rollbacks)</li>
                <li>- New experimental: <code className="text-neon-cyan">Rizz.party()</code> API</li>
                <li>- Significantly improved aura performance (~42% faster)</li>
              </ul>
            </div>
            <div>
              <p className="text-neon-magenta">### 💥 Breaking changes</p>
              <ul className="mt-2 space-y-1 pl-4 text-foreground/90">
                <li>- Now requires 8h of sleep per night (lol jk, we know)</li>
                <li>- Caffeine intake now metered per gateway</li>
              </ul>
            </div>
            <div>
              <p className="text-neon-cyan">### 🐛 Bug fixes</p>
              <ul className="mt-2 space-y-1 pl-4 text-foreground/90">
                <li>- Patched the "one more commit before bed" infinite loop</li>
                <li>- Fixed memory leak from holding too many great ideas</li>
              </ul>
            </div>
            <div>
              <p className="text-muted-foreground">### ⚠️ Known issues</p>
              <ul className="mt-2 space-y-1 pl-4 text-muted-foreground">
                <li>- Still uses vim. Won't fix.</li>
                <li>- Responds to "it works on my machine" with a smug grin</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}