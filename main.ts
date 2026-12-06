import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `SOTO AYAM LAMONGAN — East Java's golden chicken soup, crowned with koya, shrimp-cracker dust that melts into the broth.

Serves 4. Broth: 1 kampung chicken (1.2 kg), 2 L water, 4 cm galangal and 2 stalks lemongrass, bruised, 3 bay leaves, 1 1/2 tsp salt. Paste, blended smooth: 6 shallots, 4 garlic cloves, 3 cm turmeric, 2 cm ginger, 1 tsp coriander, 1/2 tsp white pepper, 3 candlenuts.

Simmer the chicken with the aromatics for 35 minutes, until the meat pulls cleanly off the bone. Lift out, shred, keep the broth simmering. Fry the paste in 3 tbsp oil, medium heat, 4 minutes, until fragrant and golden, then stir it into the broth with 1 tbsp fish sauce. Taste: savoury, warmly spiced, never flat.

Serve over 200 g rice vermicelli (soaked 5 minutes) and 2 eggs, boiled 9 minutes and halved, with bean sprouts, spring onion and celery. Ladle over the broth, scatter 2 tbsp koya (pounded shrimp crackers) and fried shallots, finish with lime and sambal. Spoon, slurp, repeat.
`;

// Gate guard: the kit requires a non-empty entry within its character limit.
// A bad entry must fail loudly here, never be written silently.
if (recipe.trim().length === 0) {
  throw new Error("entry would be empty — refusing to write a blank recipe");
}
if (recipe.length > 1000) {
  throw new Error(`entry is ${recipe.length} chars, over the 1000-char kit limit — refusing to write`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");

// Read-back verification: confirm what landed on disk is byte-identical to
// what was intended, so a truncated or failed write can never pass silently.
const written = readFileSync(outPath, "utf8");
if (written !== recipe) {
  throw new Error(
    `read-back mismatch: wrote ${recipe.length} chars but disk holds ${written.length} chars — refusing to pass a corrupt entry`,
  );
}
console.log(`wrote ${outPath} (${written.length} chars, verified)`);
