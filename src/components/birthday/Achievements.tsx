import { motion } from "framer-motion";

const ITEMS = [
  { icon: "🧙", title: "Web3 Wizard", desc: "Signs transactions in his sleep. Refuses to lose seed phrases." },
  { icon: "⚙️", title: "DevOps Sensei", desc: "kubectl get respect → ALL NAMESPACES." },
  { icon: "🥷", title: "Full-Stack Legend", desc: "Frontend, backend, that-end, this-end. All ends." },
  { icon: "🐛", title: "Bug Whisperer", desc: "Talks to stack traces. They apologize." },
  { icon: "📈", title: "0 downtime human", desc: "99.999% uptime. The .001% was for cake." },
  { icon: "💚", title: "Merged into our hearts", desc: "No conflicts. Reviewed by 20+ admirers." },
];

export function Achievements() {
  return (
    <section className="relative py-32 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            // achievements.unlocked
          </p>
          <h2 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Trophy <span className="holo-text">case</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6, rotateX: 4, rotateY: -4 }}
              style={{ transformPerspective: 1000 }}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-6 backdrop-blur-xl transition-colors hover:bg-card/70"
            >
              <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-neon-magenta/30 opacity-0 blur-3xl transition-opacity group-hover:opacity-100" />
              <div className="text-5xl">{item.icon}</div>
              <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border/50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-neon-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan" />
                unlocked
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}