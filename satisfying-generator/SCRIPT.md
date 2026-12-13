# Satisfying Script

Satisfying Script (SS) is the scene-description language built into Satisfying Generator. Version 1.0 is a line-oriented domain-specific language: one instruction per line, executed in order in the browser. Blank lines and lines beginning with `//` are ignored.

## Example

```ss
scene "Rainbow race"
mode race
physics gravity=0.18 bounce=1 speed=7 spin=0.45
rings count=8 gap=42
ball size=10
trail amount=65
style palette=ocean background=#080a12
watermark opacity=0.12
text top="READY..." bottom="GO!" size=34
```

## Instructions

| Instruction | Arguments | Purpose |
|---|---|---|
| `scene "Name"` | quoted scene name | Names the current scene |
| `mode rings` | `rings`, `race`, `square` | Selects the animation mode |
| `physics` | `gravity`, `bounce`, `speed`, `spin` | Sets physics controls |
| `rings` | `count`, `gap` | Sets ring count and opening angle |
| `ball` | `size` | Sets ball radius |
| `trail` | `amount` | Sets trail intensity from 0 to 100 |
| `style` | `palette`, `background` | Sets palette and background |
| `watermark` | `opacity` | Sets watermark opacity from 0 to 0.5 |
| `text` | `top`, `bottom`, `size` | Sets overlay captions |

## Values

- `mode`: `rings` (Ring Breaker), `race` (Ball Race), or `square` (Rainbow Square).
- `palette`: `neon`, `sunset`, `ocean`, `lime`, or `mono`.
- `gravity`: 0–0.6.
- `bounce`: 0.5–1.08. The simulation keeps collisions effectively elastic so the ball does not gradually lose its bounce.
- `speed`: 2–16.
- `spin`: 0–2.
- `count`: 3–15.
- `gap`: 18–100 degrees.
- `size`: 5–20 for the ball, 18–64 for caption text.
- `amount`: 0–100.
- `opacity`: 0–0.5.

Strings containing spaces must be wrapped in double quotes. Colors use hex notation, for example `#080a12`.

## Modes

- **Ring Breaker:** a ball passes through rotating ring openings and breaks the rings.
- **Ball Race:** five colored balls race upward in separate lanes. Each finish-line crossing increases that ball's lap count.
- **Rainbow Square:** a ball bounces inside a square, leaves a rainbow trail, and shrinks the square after every wall impact.

## Runtime

The built-in interpreter validates supported values and reports line-numbered errors in the editor. Scripts run locally in the page; no server or external compiler is required. Video capture records the canvas, including captions and watermark.
