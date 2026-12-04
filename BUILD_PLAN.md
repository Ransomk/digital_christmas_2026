# Christmas Chronicles - Build Plan

Derived from [`Christmas_Chronicles_Plan.md`](Christmas_Chronicles_Plan.md) and [`plan.md`](plan.md).

**Scope decision:** the AI chatbot / "Noel" assistant (plan Phase 3, Phase 4 generative AI, "Ask Noel" sections, the snow-globe AI nav item) is **out of scope** and will not be built.

**Order of work:** Essential -> High -> Optional. Do not start a tier until the previous one is done.

## Stack
React + TypeScript, Vite, Tailwind CSS v4, Framer Motion, Lucide icons, canvas snowfall, HTML5 audio. Content lives in `src/data/*`. Deployed by GitHub Actions to GitHub Pages. `HashRouter` + `base: './'` so deep links and asset paths work under any repo sub-path.

## Tier 1 - ESSENTIAL (build first)

### 1.1 Setup and deployment (scaffolded)
- [x] Vite + React + TS + Tailwind project, dependencies installed
- [x] `HashRouter`, relative base, `.github/workflows/deploy.yml`
- [ ] Initialise git repo, push to GitHub Enterprise, enable Pages (source: GitHub Actions) - **needs repo URL**
- [ ] Confirm the enterprise Pages URL and that the Actions workflow is permitted

### 1.2 Landing page (skeleton in place)
- [x] "Merry Christmas!" hero with animated reveal, welcome copy, tradition cards
- [x] Snowfall canvas (respects reduced motion)
- [ ] Night-sky village backdrop (SVG cottages, tree, stars, twinkling lights, occasional sleigh)
- [ ] Sequential light-up animation
- [ ] Featured Christmas story: video or podcast embed (plan.md)
- [ ] Play "We Wish You a Merry Christmas" / random carol on user click (no autoplay with sound)

### 1.3 Navigation and music
- [x] Responsive nav (hamburger on mobile), keyboard accessible
- [x] Floating music player with play/pause/mute, no autoplay
- [ ] Add licensed background instrumental in `public/audio/background.mp3`

### 1.4 Five core pages (generic template in place; content is TODO)
Each follows: Intro -> Story -> Symbolism -> Did You Know -> Experience/video.
- [ ] Star: significance, origins, star-themed imagery, short video
- [ ] Tree: write-up or rhyme, origins, tree imagery, short video
- [ ] Bakery: why plum cake = Christmas, Indian sweets table (Kerala, Goa, Maharashtra, Mangalore), easy recipe (with eggless / non-alcoholic variants, storage), short video
- [ ] Santa: Saint Nicholas origins, Santa's mission, separate history from legend
- [ ] Carols: carolling tradition, lyrics of **public-domain** carols only, playlist of 4-5 carols with on-page playback
- [ ] Per-page themed background/imagery and a reusable `VideoEmbed` (lazy, with fallback link)

### 1.5 Final polish and launch (Phase 5)
- [ ] Mobile responsiveness pass
- [ ] Accessibility: contrast, labels, keyboard, reduced motion, captions/transcripts
- [ ] Performance: image optimisation, lazy media
- [ ] Cross-browser check
- [ ] Audio/video validation, fact-check and proofread content
- [ ] Verify deployed GitHub Pages site

## Tier 2 - HIGH PRIORITY (after Tier 1 is done)
- [ ] Interactive Christmas tree decoration (stars, bells, presents, snowflakes, ornaments, lights; download PNG)
- [ ] Christmas trivia quiz (plain rule-based, no AI)
- [ ] Christmas jukebox (richer version of the carols playlist: stories, play/pause, switch tracks)
- [ ] Christmas countdown
- [ ] Christmas wish experience / greeting generator (template-based, no AI)
- [ ] Interactive plum cake recipe steps (plan lists High in Phase 2 but Optional in the MVP table - confirm)

## Tier 3 - OPTIONAL (only after Tiers 1 and 2)
- [ ] Interactive Santa tracker / "Help Santa deliver presents" mini-game
- [ ] Christmas Around the World SVG map
- [ ] Virtual plum cake baking, "What's your Christmas sweet?" quiz
- [ ] Christmas photo corner
- [ ] Extra animations and Easter eggs

## Dropped
- Noel assistant, suggested questions, AI trivia, generative AI backend, snow-globe nav item.

## Open items needing your input
1. GitHub Enterprise repo name/URL, and whether Actions deployment is allowed (else switch to publishing `dist` from a `gh-pages` branch).
2. Source of media: video/podcast links (YouTube embed vs hosted file) and licensed audio.
3. Plum cake interactive: High (Phase 2) or Optional (MVP table)?
