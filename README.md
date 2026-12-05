# Hydra Manometer (G1227) 

A 2D platformer built with HTML5 Canvas and plain JavaScript. No build step: open `index.html`.

## Goal
Equalize and seal every U-tube before any of them blows, then reach the exit.

## Controls 
| Action | Input |
|---|---| 
| Move | A / D or left / right arrows |
| Jump | W, up arrow or Space | 
| Drop through a ledge | S or down arrow | 
| Valve | Q / E, or hold left / right mouse button |
| Pause / restart | P / R | 
| Pick level | 1 / 2 |

## Mechanics
- **Manometer:** each tube's pressure gap grows over time and blows at 100. Bring it within 8 and wait 0.8 s to seal.
- **Barriers:** cycle red, amber, cyan. A barrier opens only on its own colour.
- **Silt:** touching a silted lock ends the run.
- **Level 1:** one guided lane. **Level 2:** two lanes, four tubes, faster surge and cycle.

## Test
`node tests/playthrough.js`
