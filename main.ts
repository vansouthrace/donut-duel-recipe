import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Classic Glazed Ring Donuts (makes 12)

Dough: 500g bread flour, 60g caster sugar, 7g instant yeast, 10g fine salt, 2 large eggs, 240ml warm whole milk (40°C), 60g soft unsalted butter, 1 tsp vanilla extract.
Glaze: 200g icing sugar, 3 tbsp milk, 1 tsp vanilla, pinch of salt.

1. Whisk flour, sugar, yeast and salt in a bowl. Add eggs, milk and vanilla; knead 8 minutes until smooth.
2. Beat in the butter a piece at a time; knead 5 more minutes until elastic and slightly tacky.
3. Cover and proof 60-90 minutes until doubled in size.
4. Roll out 1.5cm thick, cut 9cm rings with a 3cm hole, and rest 30 minutes until puffy.
5. Heat oil to 175°C (test: a scrap of dough bubbles and rises in 10 seconds). Fry 3-4 at a time, 60-75 seconds per side until deep golden; drain on a rack.
6. Whisk the glaze until smooth and lump-free. Dip the tops of the warm donuts and set 10 minutes. Best eaten the same day.`;

if (!ENTRY.trim() || ENTRY.length > 1000) {
  throw new Error(`Entry must be 1-1000 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(ENTRY);
console.log(`\n[${ENTRY.length} chars]`);
