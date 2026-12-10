# Classic Glazed Ring Donuts

[![make.fun · u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/vansouthrace/donut-duel-recipe/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/vansouthrace/donut-duel-recipe/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

My entry for the [Donut Duel: Recipes Go Head to Head](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7) bounty on make.fun: a classic glazed ring donut recipe I would bet my reputation on. Exact amounts, a step-by-step method with times and temperatures, and a vanilla glaze that sets — written so a beginner can cook from it tonight.

## How it works

`main.ts` holds the full recipe as a text constant, validates that it is between 1 and 1000 characters, then writes it to `/output/entry.txt`.

The recipe itself is a yeasted enriched dough: 500g bread flour with 240ml warm milk and 2 eggs (about 68% hydration), 7g instant yeast, 60g butter, proofed until doubled, rolled 1.5cm thick, cut into 9cm rings, rested until puffy, then fried at 175°C for 60-75 seconds per side and dipped in a simple vanilla icing glaze. The oil test in step 5 (a scrap of dough should bubble and rise in 10 seconds) lets a first-timer fry at the right temperature without a thermometer.

## Run

```sh
node main.ts
```

This writes the recipe to `/output/entry.txt`.
