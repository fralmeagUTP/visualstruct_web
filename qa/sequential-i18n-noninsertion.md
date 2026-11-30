# Bilingual Sequential: candidate verification, 2026-11-30
Browser: local Chromium via Playwright against a fresh development Flask session per ADT.
Seed a single value with its genuine public operation, then use the real step-by-step UI, including skip on any predictions. Collect one starting snapshot plus one snapshot per genuine instruction.

| ADT | Operation (stable ID) | Steps |
| --- | --- | ---: |
| Stack | `desapilar` | 7 |
| Queue | `desencolar` | 10 |
| Priority queue | `desencolar` | 25 |
| Linked list | `buscar_elemento` | 12 |
| Circular list | `buscar_posiciones` | 15 |
| Sublist | `eliminar_padre` | 20 |

Covered 89 steps and all six terminal results (values 41–46). Resolved the observed untranslated annotations about live/released nodes, invalid aliases, returning a copy, references to historical snapshots, and written positions. Raw C, identifier spelling, printf and embedded historical JSON are not translation inputs.

Reproduction: run `qa/sequential_i18n_inventory.py` with `VISUALSTRUCT_NON_INSERTION=1 VISUALSTRUCT_TRACE_STEPS=80`, Playwright available, `PYTHONPATH=.` and `APP_ENV=development`; optionally set `VISUALSTRUCT_CHROME` to the browser binary. Compare the resulting JSON Lines file. Also run `qa/sequential_bilingual_browser.py` to check language changes without replaying the ADT or changing raw C/printf.

Not covered by this test: other mutation/query variants, clearing branches, forced allocation failure, complex or long histories, and all possible prediction branches. This is candidate evidence, not evidence of a production rollout.
