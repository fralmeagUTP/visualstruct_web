## Implementation
The existing HTML and order are preserved; only the CSS grid breakpoint switches to one column. The gallery controller still runs on the homepage only. Instead of a visible toolbar, the gallery itself has a keyboard-focusable interactive surface for pausing, with a localized accessible name; manual arrow keys are available on focus. The timer runs every three seconds, pauses outside a visible tab and preserves the operating-system preference for reduced motion.

## Verification
Compare both locales at 360, 390 and 1366 px. Verify the same 19 images and counter, no visible toolbar or horizontal overflow, correct menu links, and automatic advancement and pause/resume in a touch-enabled browser. Keep the previous VPS image and current session volume during the rollout.
