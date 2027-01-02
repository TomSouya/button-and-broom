# Button & Broom — DESIGN.md

Style master: **game_style_design //01 Nintendo** (bright toy-like sports clarity:
signature red / pure white / sky blue, big rounded pill capsules, chunky solid
drop shadows, rounded geometric sans, bouncy elastic feedback). Accent (2/10):
TV sports broadcast scorebug — a striped lower-third bar, end-by-end score grid,
hammer icon. Only abstract parameters borrowed; all art, names and sounds original.

## Tokens
- --red #E60012 (player team, primary CTA), --blue #0099FF (rival team)
- --ice #EAF6FF, --ice-deep #BFE3F7, --ink #14213D, --gold #FFD200, --white #FFFFFF
- Arena surround: deep navy #0E2A52 boards with crowd dots; ice is the bright stage.
- Radius: pills 9999px, cards 20px. Solid offset shadows (0 4px 0 darker shade).
- Type: rounded bold sans stack ("Arial Rounded MT Bold", "Nunito", system-ui),
  heavy weights, wide letter-spacing on labels, tabular score numerals.
- Motion: cubic-bezier(0.34,1.56,0.64,1) pops; stone squash on impact; confetti
  only on end wins. No blue tap highlight; press = translateY(2px), shadow shrinks.

## Composition (vs Prism Vale, previous game — 4/4 different)
- Composition: single top-down horizontal ice sheet filling the frame, house at
  right, hack at left; Prism Vale was a 3D isometric valley. Different.
- Palette: saturated red/white/sky-blue on navy arena; Prism Vale was pastel
  mint/coral/lavender. Different.
- HUD form: broadcast scorebug bar + stone pips + power meter column; Prism Vale
  used a round minimap/compass/quest ribbon. Different.
- Typeface: chunky rounded sports sans; Prism Vale used a soft serif-ish display.
  Different.

## ui_design routing
Job: new game UI. Surface: desktop+mobile web game. Direction lead: frontend-design
(identity from //01 tokens above); build lead: game_ui_ux (anchors, safe area,
screen stack title→play→end summary→final); motion: game_feel tiers (small tick =
aim adjust, medium = stone clack + ring flash, large = end win confetti + banner).
Anti-template check: not a dark capsule HUD; the scorebug is diegetic broadcast
furniture and the sheet itself carries lines, house and brush trail.

## Round 2 revision (screenshot legibility)
Judges compare screenshots, so the sheet now explains itself in one frame:
tiered crowd stands with pennants and floodlight glow, LIVE chip, a HOUSE CAM
broadcast inset enlarging the rings, shot-stone measure line to the button
with distance label, labelled ice (delivery / hog line / guard zone / 12-8-4
ft rings / tee / back line), mown sheen bands and frost streaks, larger
stones and curlers with scarves and slider shoes, bolder brush trail, aim
preview with a named call label (DRAW · IN THE HOUSE), HAMMER pill in the
scorebug, and a left-set title card with feature tiles so the house stays
visible behind it. Core physics, controls and sound unchanged — the player
approved the feel in round 1.

## Round 3 revision (first-screen density)
Championship lettering moved onto a dark gold-trimmed board pill so crowd and
pennants never clip it; HOUSE CAM enlarged with a live COUNTING NOW footer
(counting team, points, stone number); aim call label lifted clear of the
shot-stone label with a dashed leader line; sheet gains distance ticks and a
SHEET A label; title card compacted with a YOU vs BLUE matchup strip so more
house shows; end and final cards carry a full end-by-end score table.
Core physics, controls and sound still unchanged.

## Bans
No gradients-as-decoration on UI chrome (ice shading excepted), no purple,
no thin hairline UI, no copied characters/logos, no external fonts or images.
