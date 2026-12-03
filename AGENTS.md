# AGENTS.md

Rules for agents working in `tteon.github.io` (personal portfolio & experiment log).

1. Keep content in English by default unless a specific bilingual post is requested.
2. Follow the **`experiment-storytelling`** skill contract (`~/.agents/skills/experiment-storytelling/SKILL.md`):
   - Every experiment post under `src/content/experiments/` MUST include `hypothesis`, `falsification`, `verdict` (`Supported | Refuted | Mixed | Inconclusive`), `keyMetric`, `host`, `environment` manifest fields, and a 6-stage narrative (`Motivation -> Hypothesis & Setup -> Environment -> Visual Evidence & Tables -> Mechanism Breakdown -> Scope Limits & Next Experiment`).
   - Never publish an execution failure as `Refuted` or `Supported` (always `Inconclusive`).
   - Every quantitative experiment post MUST include at least one publication-grade `figures4papers`-styled figure under `public/figures/` generated via `pubfig.py` from verified raw artifacts (visually inspected before committing).
3. Use `https://tteon.github.io` as the canonical host and **Yitae Jeong** as the portfolio name. Never brand the site as `yitae.dev` or add `public/CNAME`. The `seocho.blog` site is hosted separately in `tteon/seocho-docs`.
4. Start new posts with `draft: true` and keep them in draft until verified. Keep AUP-restricted drafts and figures in the gitignored `drafts/` directory. Never track them in this public repository or place them in `public/`.
5. Keep internal hostnames, personal paths, unapproved vendor names, unaccepted talks, and internal Beads backlogs off public portfolio pages. Use approved generic wording such as “CXL switch solutions” where appropriate.
6. Run `npm run check` before committing or pushing. It builds the site, checks internal links, and runs the safety and privacy gate. For layout or copy changes, also complete an independent privacy and editorial review and inspect the visual preview. See [PUBLISHING.md](PUBLISHING.md) for the workflow.
