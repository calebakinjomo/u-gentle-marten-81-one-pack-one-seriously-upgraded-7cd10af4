import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `ONE PACK, UPGRADED: MISO-BUTTER CHICKEN RAMEN
Broth boost: 1 tbsp white miso, 1 tbsp butter, 1 tsp soy sauce, 1/2 tsp sugar, 1 garlic clove, grated.
Protein: 1 chicken thigh, sliced thin.
Vegetables: 2 spring onions, sliced; a handful of spinach.
Egg: 1 egg, jammy.
Toppings: chilli oil, sesame seeds.
Cook: simmer 400 ml water with the seasoning sachet, miso and garlic 2 minutes on medium heat. Add the noodles, cook 3 minutes, then the chicken and spinach for the last 2 minutes until the chicken is white through. Meanwhile boil the egg 6.5 minutes, cool in cold water, halve. Pour into a bowl, top with the egg, spring onions, butter, chilli oil and sesame. Eat at once.
Variations: swap the chicken for tinned tuna and add lime; or stir in a spoon of peanut butter and sriracha for a satay bowl.
Tips: 1) Bloom the miso off the boil so it stays fragrant. 2) Keep the broth to 400 ml so it stays rich, not watery. 3) Eat within 10 minutes - noodles keep drinking the broth and go soggy.`;

mkdirSync("/output", { recursive: true });

// Gate: entry must be 1-1000 UTF-8 chars and not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} chars`);
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");
