# CRONUTS lyric and gameplay update

## Level audio
When the master is available, put a web-ready song file in the repo and set `DREAM_AUDIO_CONFIG.trackSrc` in js/lyrics.js. Add entries keyed by displayed level number (1–19), each with exact start and end seconds; optional wordStarts contains absolute song seconds for each displayed word. By default the intro plays that lyric once and the gameplay loops only its segment. To loop from the start of the track through that lyric instead, set loopStart: 0 for that level. No audio is requested until a valid track and timing entry exist. The temporary text highlight advances at a readable 240 ms per word, not synchronized to the actual recording yet.

## Regression checks
- Title, level-select, advance, pause/restart and game-over retry must show lyric and hint before Begin Dream.
- Test Dream 12 with keyboard and mobile: drive across any lane, avoid cars/cones, finish without tapping interact.
- Test Dream 13 at 320–430px screen widths and landscape; HUD and hints remain within screen.
- Dream 14: collect four of six boosts; reverse both on water and dry shore, including during active boost; return to TV and activate.
- Dream 19: at large and small scale, shadow follows actual sprite foot position; movement cannot go above star horizon. Text fits phone screen.
- Real audio/sync test pending master and timing data. Full browser/device testing required.
