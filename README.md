# escalator-queue-simulation

Interactive side-by-side simulation comparing **Walk Left / Stand Right (左行右企)** vs **Stand Both Sides (左右企穩)** escalator efficiency under identical passenger arrival streams.

## Features
- **Side-by-side 60fps HTML5 Canvas** simulation with identical deterministic arrival streams
- **Bilingual UI (`中文 | EN`)** with smooth Framer Motion transitions and hover/tap explanation tooltips
- **Realistic Transit Variables**: train arrival burst waves, height-based walk fatigue decay, impatient lane-switching into the walk lane, and bulky luggage/stroller spacing
- **Fairness & P90 Metrics**: compares walker time savings vs. stander average wait and slowest 10% (`P90`) trip times
- **Live Recharts Graphs**: rolling 90s throughput, queue length, and average trip time

## Tech Stack
- **React 18 + Vite 6 + TypeScript**
- **Tailwind CSS 3**
- **Framer Motion**
- **Recharts**
- **Lucide React**

## Local Development
```bash
npm install
npm run dev
```

Build production bundle:
```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages (Automated)
This repo includes `.github/workflows/deploy.yml` and `base: './'` in `vite.config.ts`.

1. Push the project to the `main` branch of your GitHub repository.
2. Open **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions**.
4. Push any change (or trigger `workflow_dispatch`) to publish your live demo automatically.

## Model Summary
- Escalator speed: `0.75 m/s` (`112.5 steps/min` at `0.40 m` step depth)
- Walking speed bonus: `+0.50 m/s` (effective `1.25 m/s`)
- Standing minimum spacing: `2.0 steps` (`~56.25 pax/min` per lane; `~112.5 pax/min` dual-side theoretical max)
- Walking minimum spacing: `3.0 steps` (`~62.5 pax/min` theoretical max)
- Bulky luggage / stroller: never walks, adds `+1.5` steps extra headway
- Incline assumption: `30°` (`diagonal length = 2 × vertical rise`)
