## Design Context

### Users
Recruiters, CTOs, and technical leads evaluating Irvin as a Sr Frontend Developer candidate. They visit the portfolio to assess technical competence, taste in design, and attention to detail. The portfolio must work as a professional first impression that communicates seniority and craft.

### Brand Personality
**Elegant, subtle, refined.** The design should feel polished and sophisticated without being loud or over-designed. Every detail should feel intentional. Think craftsmanship over flash.

### Emotional Goals
A balanced trifecta: **confidence & professionalism** (trustworthy senior engineer), **curiosity & admiration** (quality execution that invites exploration), and **innovation & modernity** (current with technologies and trends).

### Aesthetic Direction
- **Base inspiration**: brittanychiang.com — maintain the structural foundation (sticky sidebar, scrollable content, dark theme)
- **Theme**: Dark mode only. Background `#0a0a0a` with dot matrix texture. Slate/teal color palette.
- **Typography**: Geist Sans + Geist Mono. Clean, modern sans-serif.
- **Visual tone**: Refined and elevated. Not minimal-boring, not flashy-loud. Subtle depth through shadows, gradients, and micro-interactions.
- **Animations**: GlitchText on name (hover), ScrambledText on title, GSAP-powered. Must feel intentional, not gratuitous.
- **Anti-references**: Generic Bootstrap portfolios, overly playful/cartoon styles, heavy 3D experiences that sacrifice usability.

### Design Principles
1. **Subtlety over spectacle** — Every animation, color, and effect should enhance comprehension, not distract. Less is more, but less should be exquisite.
2. **Intentional craft** — No default styles. Every spacing, color, and transition should look hand-tuned. The portfolio itself is the proof of frontend expertise.
3. **Content-first hierarchy** — The design serves the content (experience, skills, projects). Visual embellishments must never compete with readability.
4. **Accessible by default** — WCAG AA compliance. Respect `prefers-reduced-motion`. Keyboard navigable. Sufficient contrast ratios across all text.
5. **Bilingual coherence** — ES/EN toggle must not break layouts. Design must accommodate both languages gracefully without overflow or awkward wrapping.

### Tech Stack
- Next.js 15 (App Router, Turbopack)
- React 19
- Tailwind CSS 4
- GSAP for animations
- Lucide icons
- Biome for linting/formatting
- Deployed on Vercel

### Color Palette
- Background: `slate-900` / `#0a0a0a` with dot matrix texture
- Primary text: `slate-200` / `slate-300`
- Secondary text: `slate-400`
- Muted text: `slate-500`
- **Primary accent**: `amber-200` — hover states, nav indicators, featured borders, bullet markers
- **Secondary accent**: `teal-300` / `teal-400/10` — tech badges only (functional, not decorative)
- Glitch signature: `red` + `cyan` (hero name effect only)

### Component Patterns
- Tech badges: `rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300`
- Skill badges: `rounded-full border border-slate-700/50 bg-slate-800/40 text-slate-300` (distinct from tech badges)
- Featured card: `border-l-2 border-l-amber-200/30` left accent
- Project cards: `rounded-lg border border-slate-800/60` with hover reveal
- Hover cards (experience): `-inset-x-4 -inset-y-4 rounded-md bg-slate-800/50`
- Section headers: sticky on mobile, sr-only on desktop
- Nav indicators: animated width lines `amber-200` (`w-8` → `w-16`)
- Mobile nav: fixed bottom bar with active dot indicator
