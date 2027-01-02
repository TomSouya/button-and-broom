# button-and-broom

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/TomSouya/button-and-broom/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/TomSouya/button-and-broom/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

**Button & Broom** is a complete curling match in one offline HTML file.
You are Red against a Blue AI over 4 ends, 6 stones each, with hammer,
guards, draws, takeouts and a one-stone shootout on a tie. Aim with the
mouse or arrow keys, set weight and curl, throw, then hold Shift to sweep —
two sweepers scrub ahead of your stone, friction drops, it runs farther and
straighter, and a polished brush trail shines on the ice behind it. Stones
curl harder as they slow, collide with clacks and squash, knock rivals out
of the house, and vanish past the back line. The AI reads the house: it
draws to the button, guards its shot stone and calls takeouts when you sit
shot. A broadcast scorebug tracks end, hammer, stone pips and the
end-by-end grid, a HOUSE CAM inset enlarges the rings with a live counting readout, and a measure line
calls the shot stone's distance to the button; synthesized WebAudio covers
slide, clack, sweep scrub and the win jingle. End and final cards show the full end-by-end score table. No network requests, no
external assets.

## Run it

```sh
node serve.ts  # then open http://localhost:8080
# or just open game/index.html in a desktop browser
```

## Controls

- **Mouse / ←→** aim, **↑↓** weight, **Q / E** curl, **Space** throw
- Hold **Shift / S** or the SWEEP button while your stone slides to sweep
- Drag on the sheet to aim and set weight; release throws on touch
- **Esc / P** pause, **N** mute, **R** restart

An entry for make.fun's "Make the best curling game" bounty.
SPDX-License-Identifier: MIT
