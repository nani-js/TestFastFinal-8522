# TestFast Design System

## Theme
Dark mode only. Minimal. Professional. Modern SaaS.

## Colors
```
Background:    #0a0a0a (page)
Surface:       #111111 (cards, sidebar)
Surface-2:     #1a1a1a (inputs, hover states)
Border:        #222222
Border-light:  #2a2a2a
Text-primary:  #ffffff
Text-secondary:#a1a1aa (zinc-400)
Text-muted:    #71717a (zinc-500)
Accent:        #10b981 (emerald-500) — CTAs, active states, highlights
Accent-hover:  #059669 (emerald-600)
Danger:        #ef4444
Warning:       #f59e0b
```

## Typography
- **Headings:** Poppins (600/700 weight)
- **Body:** Inter (400/500 weight)
- **Code/mono:** JetBrains Mono

## Spacing
- Section padding: 80px vertical (desktop), 48px (mobile)
- Card padding: 24px
- Sidebar width: 240px

## Components
- Radius: `rounded-xl` (16px) for cards, `rounded-lg` (8px) for inputs/buttons
- Shadow: `shadow-sm` with dark border (no colored shadows, no glow)
- Buttons: solid filled (accent), or outlined border-zinc-700

## Motion (Framer Motion)
- Page entrance: fade + slide up (y: 20 → 0, opacity: 0 → 1, duration 0.4s)
- Stagger children: 0.1s delay each
- Hover on cards: scale 1.01, border brightens
- Button hover: scale 1.02
- Counter animation: useInView + spring

## Anti-patterns (DO NOT USE)
- No gradients
- No glow/neon
- No purple or pink
- No overly colorful cards
