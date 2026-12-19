# The Lakes 10K 2027: promo pack

- `generated-assets/`: rendered PNGs (2x), sorted into `instagram-feed/`, `stories/`, `facebook/`, `print/`, `profile-pictures/` and `christmas/`. `node render.js` rewrites them. The A4 poster is 2480×3508, which is print-ready at 300 dpi.
- `assets.html`: every design, in the chosen **Route** style (topographic lake contours, the real course traced from the 2026 Strava GPX (`assets/route.js`) with km markers 1–9, start and finish, Space Grotesk / Space Mono). Wide photos sit under a maroon gradient (`.bleed`) so the route still reads on top; single-person photos go in yellow-ringed circles with the face centred. Colours are in `:root`; race details are in the `RACE` block at the bottom.
- `STRATEGY.md`: the promotion plan and timeline.
- `POSTS.md`: ready-to-paste captions and hashtags (teaser post so far).
- `proposals.html` / `proposals/`: the three styles that were offered (A Lakeside, B Bold, C Route). Kept for reference.

## Update and re-render

```bash
node render.js
```

## Swap in the original images

The race photos below are full-resolution 2026 shots, and the logo comes from the original artwork. To swap an image, replace the file and keep its name:

| File | Source |
|---|---|
| `assets/lakes10k-logo.png` | The Lakes 10K bridge logo: transparent PNG, 4327×1516, made from the original artwork in `assets/lakes10k-logo-original.pdf` (Illustrator PDF) with its maroon background removed and its yellows changed to the brand #fcf427 |
| `assets/photo-medal-pair.jpg` | 2026 photo (full res): two runners with medal → tag-a-friend |
| `assets/photo-runner-road.jpg` | 2026 photo (full res): runner on course → feed-back, tag-a-friend |
| `assets/photo-finisher-smile.jpg` | 2026 photo (full res): finisher with medal → story-back |
| `assets/photo-group-thumbs.jpg` | 2026 photo (full res): thumbs-up group → race week |
| `assets/photo-field-mountains.jpg` | 2026 (2000 px): the field heading towards the Wicklow hills → fb-event-cover, feed-save-the-date |
| `assets/photo-start-line.jpg` | 2026 (2000 px): front of the start line by the START banner → feed-early-bird |
| `assets/photo-start-wide.jpg` | 2026 (2000 px): wide shot of the start along the tree-lined road → story-back background |
| `assets/photo-lead-pack.jpg` | 2026 (2000 px): the lead pack just after the start → story-countdown (also suits a championship post) |
| `assets/photo-runner-smile.jpg` | 2026 (2000 px): smiling runner → feed-tag-a-friend, cropped to her face because her T-shirt is from another race (Roundwood) |
| `assets/photo-runner-headband.jpg` | 2026 (2000 px): laughing runner in a headband → feed-every-age |
| `assets/photo-runner-veteran.jpg` | 2026 (2000 px): veteran runner, focused → feed-every-age |
| `assets/photo-runner-bend.jpg` | 2026 (2000 px): runner on a bend with others behind → feed-course |
| `assets/photo-runner-4025.jpg` | 2026: runner 4025 on a wet country road → feed-photo-std-1, story-photo-trio |
| `assets/photo-daniels-voyage.jpg` | 2026: Daniel's Voyage team → feed-photo-std-2, story-photo-trio |
| `assets/photo-sanctuary-runners.jpg` | 2026: Sanctuary Runners group → feed-photo-std-3, story-photo-trio |
| `assets/photo-marshal-thumbs.jpg` | 2026 (2000 px): marshal giving a thumbs-up → feed-volunteers |
| `assets/photo-poster/road/start/finish.jpg` | Old low-res drafts, used only by `proposals.html` |
| `assets/qr.svg` | Regenerate when the entry link is final |
| `assets/lakes-10k-2026.gpx` | The 2026 course GPX (Strava export, 10.04 km). Source for `route.js`, `elevation.js` and the course board. |
| `assets/route.js` | Course map. Re-trace if the 2027 course changes (points every 25 m, normalised 0–1). |

## Christmas gift proofs

`xmas-feed` (4:5), `xmas-story` (9:16), `xmas-voucher-a5` (printable A5, 300 dpi), `xmas-fb-cover` (1920×1005). They carry a **PROOF · NOT YET OPEN** corner ribbon and say "Gift entries · coming soon". When gift entries go on sale: delete the `.proof` divs (or set `.proof { display:none }`) and change the "coming soon" line to the real call to action.

## Sizes

| File | Size | Use |
|---|---|---|
| poster-a4 | A4 | Print, noticeboards |
| board-route | A4 landscape (scales up) | Course map + elevation board for race HQ, website, race-week post |
| feed-back, feed-save-the-date, feed-save-the-date-buddy, feed-std-photo, feed-std-yellow, feed-std-calendar, feed-photo-std-1/2/3, feed-race-week, feed-every-age, feed-course, feed-volunteers | 1080×1350 | Instagram/Facebook feed |
| feed-early-bird, feed-tag-a-friend | 1080×1080 | Feed |
| pfp-logo, pfp-route, pfp-date, pfp-route-yellow | 1080×1080, content inside the centre circle | Profile pictures (Instagram, Facebook, Strava, X crop to a circle). `pfp-preview.png` shows them cropped, at full and ~110px size. |
| story-back, story-save-the-date, story-save-the-date-buddy, story-std-calendar, story-photo-trio, story-countdown | 1080×1920 | Stories / Reels cover |
| fb-event-cover | 1920×1005 | Facebook event header |

## Course board map

`board-route` sits the GPX route on an OpenStreetMap map. `make-map.py` downloads the tiles (zoom 15, about 35 tiles), crops them so the route box in `assets.html` lines up with the roads, and writes `assets/course-map-osm.jpg`:

```bash
python3 make-map.py assets/course-map-osm.jpg
```

Run it from a folder you don't mind filling with tile PNGs, and only when the course changes. OpenStreetMap's tile policy forbids bulk downloading. Keep the "© OpenStreetMap contributors" credit on the board.
