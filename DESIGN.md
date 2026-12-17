# Below the Grate: design notes

A first-person, Doom-style remake of *Adventure* (Crowther & Woods, 1976–77). The playable build is `index.html`, a single self-contained file with no dependencies.

## 1. What you need to build a game like this

| Layer | What it is | In this build |
|---|---|---|
| Renderer | First-person 3D view | Grid raycaster on a 480×270 canvas: textured walls, per-pixel floor/ceiling, billboard sprites, distance and lamp lighting |
| World data | Map geometry, region metadata, doors | 96×80 tile grid carved from room rectangles and corridor paths; 48 named regions, each with lit/dark, textures and description |
| Game state | Inventory, flags, item positions, score | One serialisable object `S`, autosaved to localStorage |
| Puzzle rules | Conditions on cells, items and NPCs | Rule cells (snake exits, troll bridge, beanstalk, Plover squeeze, nugget on the steps), doors (grate, fissure, rusty door), NPC interaction handlers |
| AI | Dwarves, pirate, bear | Breadth-first flow fields over the grid; dwarves throw knives on line of sight; the pirate is a timed event; the bear follows on a leash |
| Text layer | The original's narration | Teletype panel with room descriptions plus a SPEAK prompt for magic words |
| UI | HUD, automap, menus, touch controls | HTML/CSS overlays over the canvas |
| Assets | Textures, sprites, sound | Generated procedurally in code (no files), WebAudio blips |

## 2. Engine options (researched Dec 2026)

- **Custom HTML5 raycaster** (chosen for this build): zero install, runs on any browser and phone, and easy to test headlessly. Trade-off: grid-only geometry (Wolfenstein-style, not true Doom sectors with varying heights), no editor, and you hand-roll everything.
- **Godot 4** (current stable line is 4.7.x; 4.8 is in beta): free, MIT-licensed, exports to desktop, mobile and web, with real 3D and a scene editor. **This is my recommendation for a production version**: retro look via low-res viewport + nearest filtering, real heights and stairs for the pits, domes and chasms.
- **GZDoom / UZDoom**: the authentic Doom feel with true sectors, ZScript for puzzle logic and Ultimate Doom Builder for maps. Commercial games ship on it (*Selaco*, *Beyond Sunset*). Caveat: in Oct 2025 most GZDoom developers forked to UZDoom (first release 4.14.3, Nov 2025) after a leadership dispute. Pick UZDoom if you go this way. GPL licensing and the IWAD dependency (use Freedoom or your own assets) need checking for a commercial release.

## 3. Licensing (not legal advice; verify before any commercial use)

- Eric S. Raymond's **Open Adventure** (the 430-point 2.5 version) is released under **BSD-2-Clause**. Don Woods gave written permission in May 2017, and the project states both authors approved. Place names, puzzles and short quoted lines here are adapted from that lineage and credited in-game.
- "Colossal Cave" is also the title of a 2023 commercial 3D remake (Cygnus Entertainment, with Ken and Roberta Williams). This build therefore uses its own title and doesn't use that branding.

## 4. Game design

**Loop:** explore → find treasure → solve the gate puzzle → carry treasure back to the well house (+5 found, +15 deposited) → 15 treasures + 50 exploration points = 350. Each death costs 10 points, and you get three reincarnations ("orange smoke").

**Doom layer:** real-time movement, darkness that kills (walking in the dark risks falling into a pit), a lamp with a battery, knife-throwing dwarves (5 in total), the axe as a thrown weapon you have to retrieve, and an automap.

**Puzzle chain (faithful to the original's logic):**

| Gate | Solution |
|---|---|
| Steel grate | Keys from the well house |
| Little bird | Needs the cage; can't be caught while you carry the black rod |
| Fissure | Wave the rod: crystal bridge |
| Gold nugget | "You won't get it up the steps": leave via PLUGH from Y2 |
| Snake | Release the bird |
| Beanstalk | Water the plant twice (refill at the basin) |
| Rusty door | Oil from the east pit |
| Clam | Open it with the trident to get the pearl |
| Troll | Pay a treasure (the eggs are recoverable with FEE FIE FOE FOO), or bring the bear |
| Bear and chain | Feed it the food, unlock the chain with the keys |
| Dragon | "With what? Your bare hands?" → Yes |
| Ming vase | Drop the pillow first or it shatters |
| Emerald | The tight tunnel only admits you empty-handed or with the emerald; the pyramid needs PLOVER and the lamp |
| Pirate | Steals carried treasure to his chest in the maze |
| Vending machine | Coins → batteries (costs a treasure) |

**Magic words:** XYZZY (well house ↔ debris room), PLUGH (well house ↔ Y2), PLOVER (Y2 ↔ Plover room), FEE FIE FOE FOO.

**Cut for scope:** the endgame repository, the original's rich parser, Witt's End, the volcano and several minor rooms, and the bridge collapse with the bear.

## 5. Verification done

A headless Playwright playthrough walks cell by cell under the game's own movement rules and solves every puzzle in order. It deposits all 15 treasures, reaches the win screen at 349/350 (the vending-machine dead end was left unvisited), and logs no console errors. It also tests the dwarf combat, death and reincarnation, the automap, and a 390 px mobile layout with no horizontal overflow. Not tested by a human: game feel, mouse sensitivity, difficulty and the touch controls on real hardware.

## 6. Roadmap to a production version

1. Port to Godot 4: keep the region and puzzle data tables; replace the raycaster with real geometry (pits, domes, the chasm you can see across).
2. Hand-made pixel art and audio; dwarf animation frames; footsteps and ambient drips.
3. Restore the cut content and the endgame; add a full text parser as an optional "purist" mode.
4. Balance pass with playtesters (lamp duration, dwarf aggression, pirate timer).
5. Legal review of the name, quoted text and any commercial distribution.
