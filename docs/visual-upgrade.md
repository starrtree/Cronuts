# CRONUTS visual upgrade

Eight cosmetic presets, a featureless face, pixel lighting and tile depth. Choose Dream Closet from the title or pause screen. Selection is saved locally; special level costumes retain priority. No game rules or level definitions changed. Classic scripts are loaded in dependency order for static hosting without a build step.

## Regression checks before merge
- Load the title, choose each of eight looks, verify full uncropped sprite and persistence after reload.
- Enter Dream, move, dash, interact, pause, open closet, choose a look and resume.
- Test desktop and touch controls; check narrow screen and landscape closet scrolling.
- Unlock level select with existing Lucid Mode code and check all 19 dreams, especially Billie Jean, vehicle and surfer, vision and manifestation levels.
- Verify browser console is clear and no assets return 404.

This branch is a review build; no browser playthrough was performed by the author.
