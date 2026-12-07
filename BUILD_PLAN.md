# Christmas Chronicles - Build Plan

Derived from [`Christmas_Chronicles_Plan.md`](Christmas_Chronicles_Plan.md) and [`plan.md`](plan.md).

**Scope decision:** the AI chatbot / "Noel" assistant (plan Phase 3, Phase 4 generative AI, "Ask Noel" sections, the snow-globe AI nav item) is **out of scope** and will not be built.

**Order of work:** Essential -> High -> Optional. Do not start a tier until the previous one is done.

## Stack
React + TypeScript, Vite, Tailwind CSS v4, Framer Motion, Lucide icons, canvas snowfall, HTML5 audio. Content lives in `src/data/*`. GitHub Actions is not enabled, so the site is published manually with `npm run deploy`, which builds and pushes `dist` to the `gh-pages` branch. `HashRouter` + `base: './'` so deep links and asset paths work under any repo sub-path. Videos are YouTube embeds; audio files will be added later.

## Tier 1 - ESSENTIAL (build first)

### 1.1 Setup and deployment (scaffolded)
- [x] Vite + React + TS + Tailwind project, dependencies installed
- [x] `HashRouter`, relative base, `gh-pages` deploy script (`npm run deploy`)
- [x] Git repo created: `https://github.ibm.com/rans-kumar/digital-christmas-2026`
- [x] First `npm run deploy` done; Pages source set to `gh-pages` / root
- [x] Site loads: https://pages.github.ibm.com/rans-kumar/digital-christmas-2026/

### 1.2 Landing page (skeleton in place)
- [x] "Merry Christmas!" hero with animated reveal, welcome copy, tradition cards (last row centred)
- [x] Top nav hidden on landing page (cards act as navigation); kept on inner pages
- [x] Snowfall canvas (respects reduced motion)
- [x] Night-sky village backdrop (SVG cottages, tree, stars, twinkling lights, occasional sleigh) - built, needs your visual check
- [x] Sequential light-up animation (windows, then tree lights, then star; static when reduced motion is on)
- [ ] Featured Christmas story: YouTube embed (plan.md)
- [ ] Play "We Wish You a Merry Christmas" / random carol on user click (no autoplay with sound)

### 1.3 Navigation and music
- [x] Responsive nav (hamburger below 1024px), keyboard accessible, icon/label alignment fixed
- [x] Floating music player with play/pause/mute, no autoplay
- [x] Background instrumental `public/audio/background.mp3` added (about 6 MB); player set to 40% volume, shows "Music unavailable" on failure

### 1.4 Five core pages (generic template in place; content is TODO)
Each follows: Intro -> Story -> Symbolism -> Did You Know -> Experience/video.
- [x] Star: written content done (story, symbolism, facts); video placeholder
- [x] Tree: written content + original rhyme done; video placeholder
- [x] Bakery: story, sweets cards, facts, recipe (eggless / non-alcoholic variants, storage) and Shorts video done
- [x] Mistletoe: added at your request (story, symbolism, facts); video set (Frank Sinatra, "Mistletoe and Holly", `UtSUTIc8TM4`); the content needs a fact-check
- [x] Santa: Saint Nicholas origins, Santa's mission, history separated from legend; video placeholder
- [x] Carols: history, origin notes, 5-carol playlist with YouTube IDs and lyrics for all five carols (supplied by you). Not yet rebuilt or deployed.
- [x] Santa page video set (FreeSchool, `4RW7Dnnt5Yg`)
- [x] Reusable `YouTubeEmbed` (click-to-load, `youtube-nocookie.com`, fallback link, "coming soon" placeholder when no video ID)
- [ ] Per-page themed background/imagery

### 1.5 Final polish and launch (Phase 5)
- [-] Mobile responsiveness pass: code changes done (44px touch targets, smaller hero, spacing so the player does not cover content); needs a check on a real phone
- [-] Accessibility: skip link, focus rings, aria states, page titles, reduced motion done. Not yet done: a contrast check with a tool, captions/transcripts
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

## Tier 3 - OPTIONAL (only after Tiers 1 and 2)
- [ ] Interactive Santa tracker / "Help Santa deliver presents" mini-game
- [ ] Christmas Around the World SVG map
- [ ] Interactive plum cake baking steps (moved here from High, per your decision), "What's your Christmas sweet?" quiz
- [ ] Christmas photo corner
- [ ] Extra animations and Easter eggs

## Dropped
- Noel assistant, suggested questions, AI trivia, generative AI backend, snow-globe nav item.

## Open items needing your input (all deferred by you)
1. YouTube video IDs - placeholders for now; set `videoId` per page in `src/data/traditions.ts`.
2. Audio files (background instrumental, carols) - to be supplied later.
3. Carols page: each track plays a YouTube embed if it has a video ID, otherwise an audio file once added.
