# Satisfying Script

Satisfying Script (SS) is the scene-description language built into Satisfying Generator. Version 1.0 is a line-oriented domain-specific language: one instruction per line, executed in order in the browser. Blank lines and lines beginning with `//` are ignored.

## Example

```ss
scene "Rainbow Circle"
mode square
render 3d
physics gravity=0 bounce=1 speed=7 spin=0
square shrink=0.78 fill=0.82
trail amount=100
style palette=neon background=#080a12
text top="RAINBOW CIRCLE" bottom="WATCH IT SHRINK" size=34
```

## Instructions

| Instruction | Arguments | Purpose |
|---|---|---|
| `scene "Name"` | quoted scene name | Names the current scene |
| `mode rings` | `rings`, `race`, `square`, `track` | Selects the animation mode. `square` is the legacy script name for the shrinking-circle mode. |
| `render 3d` | `2d` or `3d` | Selects the visual rendering mode for every animation mode |
| `physics` | `gravity`, `bounce`, `speed`, `spin` | Sets physics controls |
| `rings` | `count`, `gap` | Sets ring count and opening angle |
| `ball` | `size` | Sets ball radius |
| `trail` | `amount` | Sets trail intensity from 0 to 100 |
| `square` | `shrink`, `fill` | Legacy command for the shrinking circle: sets its shrink factor (0.65–0.95) and ball fill fraction (0.55–0.9) |
| `style` | `palette`, `background` | Sets palette and background |
| `watermark` | none | Reserved; watermark transparency is fixed and cannot be changed by scripts |
| `text` | `top`, `bottom`, `size` | Sets overlay captions |

## Values

- `mode`: `rings` (Ring Breaker), `race` (Ball Race), `square` (Rainbow Circle), or `track` (Draw Track).
- `render`: `2d` or `3d`. The 3D style applies to all modes, including balls, rings, trails, particles, and tracks.
- `palette`: `neon`, `sunset`, `ocean`, `lime`, or `mono`.
- `gravity`: 0–0.6.
- `bounce`: 1–1.08. A value of 1 preserves speed on impact; values above 1 add a little energy.
- `speed`: 2–16.
- `spin`: 0–2.
- `count`: 3–15.
- `gap`: 18–100 degrees.
- `size`: 5–20 for the ball, 18–64 for caption text.
- `amount`: 0–100.
- `shrink`: 0.65–0.95.

Strings containing spaces must be wrapped in double quotes. Colors use hex notation, for example `#080a12`.

## Modes

- **Ring Breaker:** a ball passes through rotating ring openings and breaks the rings inside the circular arena.
- **Ball Race:** five colored balls race upward in separate lanes contained by the circular boundary. Each finish-line crossing increases that ball's lap count.
- **Rainbow Circle:** a ball bounces inside a circular boundary. The circle shrinks sharply at first, then the shrink steps become progressively smaller. The ball and rainbow trail scale down with it.
- **Draw Track:** draw a path inside the circular arena with a mouse or finger. Four balls follow the path continuously.

## Runtime

The built-in interpreter validates supported values and reports line-numbered errors in the editor. Scripts run locally in the page; no server or external compiler is required. The Firebase script library stores reusable scenes. During endless recording, a completed scene is replaced by a randomly selected script with a new mode and visual style. The visible scene is circular inside a 960×960 capture canvas; exported MP4 files use the standard square video frame.
