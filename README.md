# AGI Compass

An interactive framework exploring AGI strategy through AI developer competition, capability trajectories, systemic risks, and safety interventions.

## Overview

AGI Compass uses simplified models and interactive simulations to examine strategic questions surrounding the development of advanced AI systems.

It explores how competitive incentives, AI progress, potential risks, and layered safeguards interact, providing a structured way to reason about pathways toward safer AI development.

## Modules

### 1. Competition
A simplified two-player game-theoretic simulation modelling strategic interactions between competing AI developers.

- Explores cooperation versus competitive AI development.
- Examines incentives around capability advancement and safety investment.
- Models how competitive pressures and shared benefits influence strategic decisions.
- Allows assumptions to be adjusted to explore different cooperation and competition outcomes.

### 2. Progress
An illustrative capability growth model for exploring alternative AI progress trajectories under different assumptions.

### 3. Risks
A qualitative framework for examining potential AGI-related risks, including concentration of power, disempowerment, and limitations in oversight.

### 4. Defence
A defence-in-depth model exploring how multiple safeguards interact, including the effects of correlated failures and common-cause risks.

### 5. Strategic Interventions
A weighted scoring framework for comparing hypothetical interventions aimed at improving the safety and governance of advanced AI development.

## Methodology

The project combines:
- Game theory and strategic interaction.
- Scenario-based capability modelling.
- Qualitative AI risk analysis.
- Defence-in-depth modelling.
- Multi-criteria decision analysis.

## Demo

Run the netlify deployment link above.

## What I learned
- With the default assumptions, both developers race even though mutual
  cooperation pays more. A large enough penalty for breaking commitments
  changes this.
- Layered safeguards look much weaker when they can fail together: with the
  defaults, residual exposure rises from 12% to 29.6%.
- The intervention ranking depends more on the scores I assigned than on
  the weights.

## Limitations

AGI Compass is an exploratory prototype. Its quantitative parameters are illustrative rather than empirically calibrated. Capability trajectories are not AGI forecasts, risk assessments are qualitative, and intervention scores involve subjective assumptions.

## Next steps
- Justify each intervention score with a source.
- Add a progress scenario where growth slows or jumps.

The models are intended to support structured reasoning and sensitivity analysis, not provide definitive predictions or policy recommendations.
