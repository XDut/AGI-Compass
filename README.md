# AGI Compass
Independent educational prototype inspired by BlueDot's AGI Strategy course. Not affiliated with BlueDot.

## Run
Open index.html in any modern browser. No dependencies, keys or installation. Can be hosted via GitHub Pages.

## Research question
Under what assumptions can institutions make cooperation and layered safeguards more attractive and robust?

## Modules
1. Competition: symmetric two-player payoff model. Cooperate dominates when shared marginal benefit + expected racing penalty > private racing advantage. Example defaults (3+1<5) imply racing; increasing the penalty to 3 flips the equilibrium.
2. Progress: illustrative compound growth index, not AGI forecasts.
3. Risks: qualitative assessment of concentration, disempowerment, and oversight; record evidence and counterarguments.
4. Defence: product of conditional layer failures; stress test with a common-failure mixture. Defaults yield 12% conditional residual exposure and 29.6% under the 20% mixture. These are arithmetic illustrations, not real-world risk probabilities.
5. Action: weighted scoring of hypothetical interventions, plus research notes export. All scores are subjective placeholders.

## Research agenda before publishing
- Read https://bluedot.org/courses/agi-strategy and relevant primary research linked below.
- Replace placeholder assumptions with justified ranges where possible; cite sources and distinguish facts from judgments.
- Compare game model with repeated games and institutional enforcement; document missing variables.
- Write a short report with counterarguments, sensitivity results and one concrete next step.
- Ask a reviewer to challenge the model. Disclose AI assistance when describing your contribution.

## Limitations
No empirical calibration, no predictive validity, no real-world risk probabilities. No external review. The model is deliberately small and does not represent actual labs or governments. Inputs are not saved automatically; export notes before closing.

## Research sources and limitations

[BlueDot AGI Strategy](https://bluedot.org/courses/agi-strategy) · [METR](https://metr.org/) · [Epoch AI](https://epoch.ai/) · [International AI Safety Report](https://internationalaisafetyreport.org/) · [GovAI](https://www.governance.ai/)

These are starting points for research, not sources of the toy parameters. This project is not affiliated with BlueDot. No real-world empirical calibration or external validation has been performed.

## Source structure
- `index.html`: page markup
- `css/styles.css`: styling
- `js/common.js`: shared DOM helpers
- `js/competition.js`, `progress.js`, `risk.js`, `defence.js`, `interventions.js`: individual modules
- `js/export.js`: research note download
- `js/app.js`: initialization and event handling
