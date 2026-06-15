import { useEffect, useState } from "react";
import { HeroScene } from "./HeroScene";
import { TerminalToast } from "./TerminalToast";
import { Achievements } from "./Achievements";
import { Changelog } from "./Changelog";
import { MakeAWish } from "./MakeAWish";

export function BirthdayPage() {
  // SSR guard: three.js must only render in the browser.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <main className="grain relative min-h-screen w-full overflow-x-hidden bg-background text-foreground">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 -left-40 h-[40rem] w-[40rem] rounded-full bg-neon-magenta/20 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[40rem] w-[40rem] rounded-full bg-neon-cyan/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-neon-lime/15 blur-[120px]" />
      </div>

      <HeroScene mounted={mounted} />
      <TerminalToast />
      <Achievements />
      <Changelog />
      <MakeAWish />

      <footer className="border-t border-border/40 py-10 text-center text-sm text-muted-foreground">
        Built with <span className="text-neon-magenta">♥</span> and too much caffeine ·{" "}
        <span className="font-mono">v{new Date().getFullYear()}.0.0</span>
      </footer>
    </main>
  );
}