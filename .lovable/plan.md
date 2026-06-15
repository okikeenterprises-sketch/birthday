## Happy Birthday, Rizz Bender 🎂

A single-page, 3D-animated birthday site built for a full-stack / web3 / devops developer. Tongue-in-cheek dev humor, glossy motion, no boring "Happy Birthday" cake stock photo.

### The vibe
Dark cyber-glass aesthetic — deep space background, holographic gradients (cyan → magenta → lime), glow, grain. Think "deploying to mainnet" energy meets birthday party. Floating 3D objects (a birthday cake made of stacked server racks, an ETH coin with a candle on top, a floating "git commit -m 'happy bday'" terminal).

### Sections (single scroll page)

1. **Hero — 3D scene**
   - Animated 3D canvas (React Three Fiber + drei): a rotating low-poly birthday cake whose tiers are stylized server racks / blockchain blocks, with floating candles that flicker. Orbit drift on mouse move. Particles/sparkles in the background.
   - Big kinetic headline: "HAPPY BIRTHDAY, RIZZ BENDER" with a gradient + glitch shimmer. Subline: "v(this year).0.0 — successfully deployed to production 🚀"
   - A "Light the candles" button → triggers candle flames + confetti burst (canvas-confetti).

2. **Terminal toast**
   - A fake macOS terminal window that types out (typewriter effect) a birthday message as if running `npm run birthday`:
     ```
     $ rizz --celebrate --year=this
     ✔ Compiling good vibes...
     ✔ Deploying cake to mainnet...
     ✔ 100% test coverage on awesomeness
     🎉 Birthday shipped successfully
     ```

3. **Achievements unlocked (3D cards)**
   - Bento grid of tilt-on-hover glass cards with floating mini-3D icons:
     - "Full-Stack Legend" · "Web3 Wizard 🧙" · "DevOps Sensei" · "Bug Whisperer" · "0 downtime human" · "Merged into our hearts (no conflicts)"

4. **The roast block (changelog style)**
   - Styled like a GitHub release notes / CHANGELOG.md: playful "what's new in Rizz v[year]" — fake patch notes, breaking changes ("now requires 8h of sleep, lol jk"), known issues ("still uses vim").

5. **Sign the guestbook / birthday wish**
   - Big animated "Make a wish" button — clicking blows out the candles (3D scene reacts), screen fills with confetti, and a final fullscreen message appears: "🎉 Wish deployed. Have the best year ever."
   - Small footer: "Built with ❤️ and too much caffeine."

### Motion & interaction
- React Three Fiber + drei for the 3D cake/coins/candles.
- Framer Motion for section reveals, kinetic text, magnetic buttons, tilt cards.
- canvas-confetti for the celebration bursts.
- Subtle scroll-linked parallax on the hero. Grainy noise overlay for that polished feel.

### Technical notes
- New deps: `three`, `@react-three/fiber`, `@react-three/drei`, `framer-motion`, `canvas-confetti`.
- All 3D rendered client-side only (dynamic mount guard) so SSR doesn't choke on `window`.
- Replaces `src/routes/index.tsx` placeholder.
- Updates page metadata (title/description/og) to "Happy Birthday Rizz Bender".
- Adds a few design tokens (neon cyan, magenta, lime) to `src/styles.css`.
- No backend, no database — pure frontend party.

### What I'll need from you later (optional)
- A real photo of Rizz to drop into the hero (otherwise I'll use a stylized 3D avatar placeholder).
- Any inside jokes / nicknames / favorite stack you want sprinkled in.

Hit "Implement plan" and I'll build it. 🎈