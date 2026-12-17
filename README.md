# Below the Grate

A first-person, Doom-style tribute to *Adventure* (Colossal Cave Adventure, Will Crowther & Don Woods, 1976–77). Walk the caves with a brass lantern, solve the original puzzles, fight knife-throwing dwarves and bring fifteen treasures back to the well house for 350 points.

## Play

Open `index.html` in any modern browser. It's one self-contained file with no install and no build step, and it works offline (fonts fall back to system ones). Progress autosaves in the browser.

Controls: WASD to walk, the mouse or arrow keys to look, E to use or take, Q to drop, 1–7 to select an item, F to throw the axe, L for the lamp, T to speak a word, M for the automap, Esc to pause. Touch buttons appear on phones.

## Files

| File | What it is |
|---|---|
| `index.html` | The game: a custom raycaster, procedural art and sound |
| `DESIGN.md` | Research, engine options, puzzle list and a production roadmap |
| `SLICE_BRIEF.md` | Brief for an engine trial: the same opening slice built in Godot 4 and Talos Engine, with a scorecard |
| `tests/walkthrough.js` | Headless Playwright playthrough that solves every puzzle and checks the win screen, combat, death, automap and mobile layout |

## Test

```sh
npm install playwright   # once, if Playwright isn't already available
node tests/walkthrough.js
```

Screenshots are written to `tests/shots/`.

## Credits

Places, puzzles and some text are adapted from *Adventure* by Will Crowther and Don Woods. Eric S. Raymond released the 2.5 source as [Open Adventure](https://gitlab.com/esr/open-adventure) under BSD-2-Clause with their permission. This is an unofficial fan tribute. The MIT licence in this repository covers the original code here, not the adapted *Adventure* material.
