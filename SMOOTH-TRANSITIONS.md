# Smooth transition revision
Branch: experiment/immersive-editorial-b. No main or Redesign A changes.
- Added a 105ms desktop / 80ms mobile exponential settling pass on scroll progress. The webpage still uses native scrolling; no scroll hijacking, wheel interception or animation library.
- Stops requestAnimationFrame after convergence, in hidden tabs, offscreen and in static/reduced mode.
- Initial load, restored scroll positions and changed viewport widths snap to the correct composition. Height-only resize events retain damping so mobile browser toolbar changes do not reset it.
- Replaced piecewise linear word dwell with two quintic arcs: position, velocity and acceleration join continuously at the center.
- Widened the opening product movement and coordinated reveal/fabric timing.
- Blush and fabric fade out before sticky release, matching the paper background of the collection.
- Removed the solid reveal-panel patch and narrowed the mobile fabric layer to keep text clear.
- Reduced the collection's leading whitespace slightly.
- The keychain-drift keyframes, duration, perspective sway, cutout assets and captions remain unchanged.

Validation:
- Build PASS: 13 pages. Audit PASS: 36 asset references, 191 internal links, zero problems.
- Tests PASS: 2002 scroll positions, forward/reverse mapping, non-overlapping headings, 60/120Hz mathematical damping equivalence, convergence, no overshoot, center dwell continuity, paper handoff and AA palette.
- Browser desktop/mobile: scroll progress visibly settles after a scroll input while native scrollY remains fixed; reverse scroll works; no horizontal overflow.
- Ending blush opacity reaches approximately zero against paper RGB(255,250,242).
- Ambient animation remains keychain-drift; keyboard static mode and reduced-preference fixture report animation-name:none.
- No browser errors or warnings in the local checks.
- Reduced preference uses the documented local fixture; physical-device limitations remain.
