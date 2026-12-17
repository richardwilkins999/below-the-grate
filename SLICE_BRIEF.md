# Below the Grate: engine trial slice brief

**Purpose:** build the same playable slice of *Below the Grate* in **Godot 4** and in **Talos Engine**, under the same conditions, then pick the engine for the full game from evidence rather than from marketing.

**Who this is for:** an AI coding assistant (Claude Code) working on a Windows 10/11 PC, with a person approving changes. Give the assistant the shared spec (sections 1–6) plus **one** engine section (7 or 8). Don't let either run see the other's work.

**Reference build:** the browser prototype (`index.html`, published at https://claude.ai/artifact/CPiUZCsPHwutv9Mt896TVn). It's the source of truth for layout, rules and text where this brief is silent. Its game logic is plain JavaScript and can be read directly.

---

## 1. What the slice is

The opening of the game, from the road to the Hall of Mists: about 12 named places, 9 items, two puzzles, darkness, the first dwarf, and one treasure that can't be carried back up. It exercises every system the full game needs (first-person movement, lighting and darkness, items, interaction, rule-gated passages, a magic word, narration, NPC combat, save) without the 15-treasure content load.

**Done means** a person can:

1. Start at the end of the road, walk into the well house and pick up the keys, lamp, food and bottle.
2. Unlock the grate with the keys and go down into the cave.
3. Find the wicker cage in the Cobble Crawl and the black rod in the Debris Room, and read "MAGIC WORD XYZZY" on the wall.
4. Fail to catch the bird while carrying the rod, then drop the rod and catch it in the cage.
5. Say XYZZY in the Debris Room to teleport to the well house, and back.
6. Walk down the steps to the Hall of Mists, where the dwarf throws an axe that misses. Pick up the axe, and fight and kill at least one dwarf by throwing it.
7. Find the gold nugget in the Low Room (+5 score), and be stopped at the steps with "The dome is unclimbable."
8. Die (by knives or by walking in the dark without the lamp) and be offered reincarnation at the well house.
9. Quit, relaunch and continue from the save.

## 2. Map (grid units, 1 unit = 1 cell ≈ 3 m)

Coordinates are taken from the prototype's 96×80 grid; x runs east, y runs south, and rectangles are inclusive. In a true-3D engine treat one cell as a 3 m square, wall height 3 m, and keep the topology and relative layout. Height changes are welcome (the steps and the pit should actually descend) as long as the connections stay the same.

| Region (shown name) | Shape | Lit? | Wall / floor look |
|---|---|---|---|
| End of Road | rect (2,2)–(24,14) minus building, with tree pillars at (3,3) (5,6) (4,11) (7,13) (20,3) (22,6) (19,9) (23,12) (21,13) (3,8) (18,13) (22,10) (6,9) | daylight, sky | forest edge / grass |
| Inside Building | walls on rect (8,3)–(17,10); interior (9,4)–(16,9); doorway cells (12,10), (13,10) | lit | brick outside, whitewash inside / tiles; wooden ceiling |
| Valley | rect (12,15)–(14,21) | daylight | forest / grass |
| Outside Grate | rect (10,22)–(16,25) | daylight | rock / dirt |
| Steel grate | door at (13,26) | n/a | steel bars set in concrete |
| Below the Grate | rect (12,27)–(14,28) | dark | rock |
| Cobble Crawl | path (13,29)→(13,31)→(24,31) | dark | rock / cobbles; a low ceiling is welcome |
| Debris Room | rect (25,29)–(30,33); the north wall cells (27,28) and (28,28) are carved "MAGIC WORD XYZZY" | dark | rock / mud |
| Sloping E/W Canyon | path (31,31)→(36,31) | dark | rock |
| Splendid Chamber | rect (37,29)–(42,33) | dark | orange flowstone ("frozen rivers of orange stone") |
| Top of Small Pit | path (43,31)→(46,31) | dark | pale misty rock |
| Rough Stone Steps | path (46,32)→(46,36), descending | dark | misty rock |
| Hall of Mists | rect (40,37)–(52,42); its other exits are sealed for the slice | dark | misty rock, wisps of mist |
| Low Room | path (46,43)→(46,45), rect (44,46)–(48,48); the south wall (46,49) reads "YOU WON'T GET IT UP THE STEPS" | dark | rock / dirt |

**Player start:** (12.5, 12.5), facing north toward the building door.

## 3. Items and fixtures

| Thing | Position | Notes |
|---|---|---|
| Set of keys | (10.5, 5.5) | Unlocks the grate |
| Brass lantern | (12.5, 5.0) | Light source; L toggles it; battery 1,800 s of on-time |
| Tasty food | (14.5, 5.5) | Carried only (used by the bear later in the game) |
| Small bottle (of water) | (15.5, 7.0) | Shows its contents: water, oil or empty |
| Spring (fixture) | (10.5, 8.5) | Fills an empty bottle with water |
| Wicker cage | (19.5, 31.5) | Holds the bird; shows the bird inside when full |
| Black rod with a rusty star | (29.5, 32.5) | Scares the bird |
| Little bird | (40.5, 30.5) | Catchable only with the cage and without the rod |
| Large gold nugget | (46.5, 47.5) | Treasure; first pick-up +5 |
| Dwarvish axe | spawns on the first Hall of Mists entry | Thrown weapon; must be picked up again after each throw |

Inventory holds at most **7** items. Carrying more gives "You can't carry anything more. You'll have to drop something first."

## 4. Rules

- **Interaction:** one "use" key acts on whatever is in front of the player within about 1.7 cells: it takes an item, or applies a carried item (keys on the grate, cage on the bird). One key drops the selected item; number keys select an item.
- **Darkness:** a cell is lit if its region is lit, or the player carries a lamp that is switched on with battery left. On entering the first unlit cell: "It is now pitch dark. If you proceed you will likely fall into a pit." Each further new unlit cell has a 15% chance of: "You fell into a pit and broke every bone in your body!" (death).
- **Grate:** locked until the player uses it while carrying the keys: "The grate is now unlocked." It stays open.
- **Bird:**
  - without the cage: "You can catch the bird, but you cannot carry it."
  - with the rod: "The bird was unafraid when you entered, but as you approach it becomes disturbed and you cannot catch it."
  - otherwise: "You catch the bird in the wicker cage."
- **XYZZY:** a SPEAK prompt (T or Enter) takes typed words. XYZZY moves the player between the Debris Room and Inside Building (in either direction) along with everything they carry. Anywhere else: "Nothing happens."
- **Steps:** the player can't enter the steps while carrying the nugget: "The dome is unclimbable."
- **First dwarf:** on first entering the Hall of Mists, show "A little dwarf just walked around a corner, saw you, threw a little axe at you which missed, cursed, and ran away." and drop the axe about one cell in front of the player.
- **Dwarves:**
  - 30 s after the first meeting, while the player is in the Hall of Mists or Low Room, spawn a dwarf out of sight 7–16 cells away. At most 2 at once, and 5 in total.
  - Dwarves path toward the player. With line of sight within 7 cells, they stop and throw a knife every 2.2–4.0 s (projectile 6.5 cells/s, slight aim spread, 9–16 damage).
  - Player health is 100.
  - A thrown axe (9 cells/s, about 9-cell range) kills a dwarf on hit: "You killed a little dwarf. The body vanishes in a cloud of greasy black smoke." The axe lands where it stopped.
- **Health:** health regenerates at 10/s inside the building only.
- **Death and reincarnation:**
  - On death, carried items drop at the last lit cell; the lamp goes back to the well house, switched off.
  - Ask: "Oh dear, you seem to have gotten yourself killed. I might be able to help you out, but I've never really done this before. Do you want me to try to reincarnate you?"
  - Yes: respawn in the building, −10 score, with three reincarnations in total. No, or the fourth death: end screen.
- **Score (slice):** +5 for finding the nugget, plus exploration of round(50 × places visited / total places in the slice), minus 10 per death.
- **Save:** autosave every 15 s and after key events. Continue on the title screen.

## 5. Presentation

- **Look:** Doom-era retro. Render at a low internal resolution (about 480×270) and upscale with nearest-neighbour filtering. Use pixel-art textures and billboard sprites for items and creatures. Fog and darkness come from the lamp falloff; outdoors gets a sky.
- **Narration:** a teletype strip shows each place's description on first entry (texts in section 6), and the short name on later visits. Event messages also appear briefly over the view.
- **HUD:** health, lamp state and minutes left, score out of 350, lives, 7 inventory slots with icons, and the current place name.
- **Automap:** M shows the cells already seen.
- **Audio:** simple effects for take, drop, throw, hurt, magic and the grate opening.
- **Credits** (must be in-game): "Places, puzzles and some text are adapted from *Adventure* by Will Crowther and Don Woods; Open Adventure is released under BSD-2-Clause by Eric S. Raymond with their permission. An unofficial fan tribute."

## 6. Place descriptions (use verbatim)

- **End of Road:** You are standing at the end of a road before a small brick building. Around you is a forest. A small stream flows out of the building and down a gully to the south.
- **Inside Building:** You are inside a building, a well house for a large spring. Treasures dropped here are safe, and they count toward your score.
- **Valley:** You are in a valley in the forest beside a stream tumbling along a rocky bed. The stream sinks into the ground ahead.
- **Outside Grate:** You are in a 20-foot depression floored with bare dirt. Set into the dirt is a strong steel grate mounted in concrete. A dry streambed leads into the depression.
- **Below the Grate:** You are in a small chamber beneath a 3x3 steel grate to the surface. A low crawl over cobbles leads inward.
- **Cobble Crawl:** You are crawling over cobbles in a low passage.
- **Debris Room:** You are in a debris room filled with stuff washed in from the surface. A note on the wall says, "MAGIC WORD XYZZY".
- **Sloping E/W Canyon:** You are in an awkward sloping east/west canyon.
- **Splendid Chamber:** You are in a splendid chamber thirty feet high. The walls are frozen rivers of orange stone.
- **Top of Small Pit:** At your feet is a small pit breathing traces of white mist. Rough stone steps lead down into it.
- **Rough Stone Steps:** You are on rough stone steps winding down through a dome of mist.
- **Hall of Mists:** You are at one end of a vast hall stretching forward out of sight. Wisps of white mist sway as if alive. Passages lead west toward a fissure, south to a low room, and steeply down to the east.
- **Low Room:** You are in a low room with a crude note on the wall. The note says, "You won't get it up the steps".

---

## 7. Engine section A: Godot 4

- **Version:** the current stable 4.x release (4.7.x at the time of writing; don't use the 4.8 beta). Language: GDScript.
- **Suggested approach** (the agent may choose otherwise, but should say why):
  - Build the map from the grid data in section 2 with a script that generates the geometry (for example GridMap or generated meshes), so the layout stays data-driven for the full game.
  - Put the game state in one autoload singleton; puzzle rules become functions over that state.
  - For the retro look, render a 3D camera into a low-resolution SubViewport with nearest filtering, and draw items and creatures as Sprite3D billboards.
  - Use an OmniLight3D on the player as the lamp, with very low ambient light in the cave.
- **Testing:** write a scripted playthrough test that runs headless (`godot --headless`) and performs steps 1–9 of section 1 through the game's own rules, failing loudly on any step.
- **Export:** a Windows build, plus a Web build to check browser play.

## 8. Engine section B: Talos Engine

- **Prerequisites:**
  - Talos Engine is invite-only. Apply at https://talosengine.ai/access/ and get an invite before starting.
  - Install by following https://talosengine.ai/start/: the launcher signs in, installs the engine, and `--connect-ai` connects the assistant to the project over MCP.
  - Record the engine version used (0.8.3 at the time of writing).
- **Read first:** the docs at https://docs.talosengine.ai/latest/ and the known issues at https://talosengine.ai/known-issues/. That list includes "A new first-person project can look dark and flat": fix it through World Settings exposure and ambient, but keep the cave dark where the rules require it.
- **Approach:**
  - Use the engine's own tools for scenes, scripts (TypeScript) and checks, and its automated playtest to drive steps 1–9 of section 1.
  - Keep the map data-driven from section 2 wherever the engine allows.
  - Use the first-party shooter plugin only if it helps the axe and knife combat; don't let it replace the rules in section 4.
  - Don't assume API or tool names: take them from the docs.
- **Export:** a Windows .exe, plus a Web export (in preview; needs a browser with WebGPU).

---

## 9. Running the trial fairly

- **Same assistant and model** for both runs, a fresh project each time, and this brief as the only spec.
- **Same budget:** one working day of wall-clock time (or a fixed token budget), stopping at the cap even if unfinished.
- **Same human role:** approve or reject changes and answer questions, but don't write code or hand-edit scenes. Log every time you step in, and why.
- **Keep:** the assistant's transcript, the final project, the exported builds and the test output.

## 10. Scorecard

| Measure | How | Godot | Talos |
|---|---|---|---|
| Time to first walkable build | minutes from start | | |
| Section 1 steps passing (automated) | count out of 9 | | |
| Section 1 steps passing (played by a person) | count out of 9 | | |
| Rule fidelity | rules in section 4 behaving exactly as written, out of 10 | | |
| Human interventions | count and type | | |
| Crashes or editor failures | count | | |
| Frame rate on your PC | average in the Hall of Mists with 2 dwarves | | |
| Exports | Windows / Web / other working? | | |
| Build size | MB | | |
| Look and feel | your rating, 1–5, after 15 minutes of play | | |
| Confidence to build the full game here | your rating, 1–5, with one sentence on why | | |

**Decision rule (suggested):** choose Talos only if it is clearly ahead on the steps passing and on human interventions, *and* you accept its beta status, its Windows-only editor, its closed source and its paid plans after March 2027. Otherwise choose Godot. A tie goes to Godot: it's open source and mature, it has no vendor risk, and it exports to mobile.
