# Satisfying Script

Satisfying Script (SS) is the scene-description language built into Satisfying Generator. Version 1.0 is a line-oriented domain-specific language: one instruction per line, executed in order in the browser. Blank lines and lines beginning with `//` are ignored.

## Example

```ss
scene "Rainbow Square"
mode square
physics gravity=0 bounce=1 speed=7 spin=0
square shrink=0.78 fill=0.82
trail amount=100
style palette=neon background=#080a12
text top="RAINBOW SQUARE" bottom="WATCH IT SHRINK" size=34
```

## Instructions

| Instruction | Arguments | Purpose |
|---|---|---|
| `scene "Name"` | quoted scene name | Names the current scene |
| `mode rings` | `rings`, `race`, `square`, `track` | Selects the animation mode |
| `physics` | `gravity`, `bounce`, `speed`, `spin` | Sets physics controls |
| `rings` | `count`, `gap` | Sets ring count and opening angle |
| `ball` | `size` | Sets ball radius |
| `trail` | `amount` | Sets trail intensity from 0 to 100 |
| `square` | `shrink`, `fill` | Sets the initial shrink factor (0.65–0.95) and ball diameter as a fraction of the inner square (0.55–0.9) |
| `style` | `palette`, `background` | Sets palette and background |
| `watermark` | none | Reserved; watermark transparency is fixed and cannot be changed by scripts |
| `text` | `top`, `bottom`, `size` | Sets overlay captions |

## Values

- `mode`: `rings` (Ring Breaker), `race` (Ball Race), or `square` (Rainbow Square), or `track` (Draw Track).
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

- **Ring Breaker:** a ball passes through rotating ring openings and breaks the rings.
- **Ball Race:** five colored balls race upward in separate lanes. Each finish-line crossing increases that ball's lap count.
- **Rainbow Square:** a ball bounces inside a square and leaves a rainbow trail. The square shrinks sharply at first, then the shrink steps become progressively smaller. The ball fills most of the square and scales down with it; the rainbow trail also gets shorter and thinner as the square shrinks.
- **Draw Track:** draw a path directly on the canvas with a mouse or finger. Four balls follow the drawn path continuously.

## Runtime

The built-in interpreter validates supported values and reports line-numbered errors in the editor. Scripts run locally in the page; no server or external compiler is required. The Firebase script library stores reusable scenes. During endless recording, a completed scene is replaced by a randomly selected script with a new mode and visual style. Video capture renders a 960×960 square canvas and exports MP4.
