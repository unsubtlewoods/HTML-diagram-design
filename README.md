# The Lakes 10K 2027: promo pack

- `out/`: rendered PNGs (2x). The A4 poster is 2480×3508, which is print-ready at 300 dpi.
- `assets.html`: every design, in the chosen **Route** style (topographic lake contours, the real course traced from the 2026 Strava GPX (`assets/route.js`) with km markers 1–9, start and finish, Space Grotesk / Space Mono). Colours are in `:root`; race details are in the `RACE` block at the bottom.
- `STRATEGY.md`: the promotion plan and timeline.
- `proposals.html` / `proposals/`: the three styles that were offered (A Lakeside, B Bold, C Route). Kept for reference.

## Update and re-render

```bash
node render.js
```

## Swap in the original images

The images in `assets/` are upscaled from Canva preview thumbnails, which is draft quality only. Export the originals from Canva and save them over these files, keeping the names:

| File | Source |
|---|---|
| `assets/lakes10k-logo.png` | The Lakes 10K bridge logo (transparent PNG preferred) |
| `assets/photo-poster.jpg` | Runners with the balloon (2026 poster) |
| `assets/photo-road.jpg` | Field on the road past the cottage |
| `assets/photo-start.jpg` | Start line |
| `assets/photo-finish.jpg` | Two finishers in teal |
| `assets/qr.svg` | Regenerate when the entry link is final |
| `assets/route.js` | Course map. Re-trace if the 2027 course changes (points every 25 m, normalised 0–1). |

## Sizes

| File | Size | Use |
|---|---|---|
| poster-a4 | A4 | Print, noticeboards |
| feed-save-the-date, feed-race-week | 1080×1350 | Instagram/Facebook feed |
| feed-early-bird, feed-tag-a-friend, avatar | 1080×1080 | Feed, profile picture |
| story-back, story-countdown | 1080×1920 | Stories / Reels cover |
| fb-event-cover | 1920×1005 | Facebook event header |
