# The Lakes 10K 2027: promo pack

- `out/`: rendered PNGs (2x). The A4 poster is 2480×3508, which is print-ready at 300 dpi.
- `assets.html`: every design, in the chosen **Route** style (topographic lake contours, the real course traced from the 2026 Strava GPX (`assets/route.js`) with km markers 1–9, start and finish, Space Grotesk / Space Mono). Colours are in `:root`; race details are in the `RACE` block at the bottom.
- `STRATEGY.md`: the promotion plan and timeline.
- `POSTS.md`: ready-to-paste captions and hashtags (teaser post so far).
- `proposals.html` / `proposals/`: the three styles that were offered (A Lakeside, B Bold, C Route). Kept for reference.

## Update and re-render

```bash
node render.js
```

## Swap in the original images

The race photos below are full-resolution 2026 shots. The logo is still upscaled from a Canva thumbnail (draft quality); replace it with the original file, keeping the name:

| File | Source |
|---|---|
| `assets/lakes10k-logo.png` | The Lakes 10K bridge logo (transparent PNG preferred) |
| `assets/photo-medal-pair.jpg` | 2026 photo (full res): two runners with medal → tag-a-friend |
| `assets/photo-runner-road.jpg` | 2026 photo (full res): runner on course → feed-back, tag-a-friend |
| `assets/photo-finisher-smile.jpg` | 2026 photo (full res): finisher with medal → story-back |
| `assets/photo-group-thumbs.jpg` | 2026 photo (full res): thumbs-up group → race week |
| `assets/photo-poster/road/start/finish.jpg` | Old low-res drafts, used only by `proposals.html` |
| `assets/qr.svg` | Regenerate when the entry link is final |
| `assets/route.js` | Course map. Re-trace if the 2027 course changes (points every 25 m, normalised 0–1). |

## Christmas gift proofs

`xmas-feed` (4:5), `xmas-story` (9:16), `xmas-voucher-a5` (printable A5, 300 dpi), `xmas-fb-cover` (1920×1005). They carry a **PROOF · NOT YET OPEN** corner ribbon and say "Gift entries · coming soon". When gift entries go on sale: delete the `.proof` divs (or set `.proof { display:none }`) and change the "coming soon" line to the real call to action.

## Sizes

| File | Size | Use |
|---|---|---|
| poster-a4 | A4 | Print, noticeboards |
| feed-back, feed-save-the-date, feed-race-week | 1080×1350 | Instagram/Facebook feed |
| feed-early-bird, feed-tag-a-friend | 1080×1080 | Feed |
| pfp-logo, pfp-route, pfp-date, pfp-route-yellow | 1080×1080, content inside the centre circle | Profile pictures (Instagram, Facebook, Strava, X crop to a circle). `pfp-preview.png` shows them cropped, at full and ~110px size. |
| story-back, story-countdown | 1080×1920 | Stories / Reels cover |
| fb-event-cover | 1920×1005 | Facebook event header |
