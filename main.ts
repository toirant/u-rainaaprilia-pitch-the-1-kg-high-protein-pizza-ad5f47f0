// Entry for the make.fun bounty "Pitch the 1 kg High-Protein Pizza"
// (u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0).
//
// Writes one short pitch (1-600 characters) for the 1 kg high-protein
// pizza recipe to /output/entry.txt. The pitch names the ingredients and
// amounts that carry a whole kilo of pizza to a genuinely high protein
// count, sells the eating, and stays practical for an ordinary cook with
// a home oven and shop-bought ingredients.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The pitch: concrete protein numbers, craveable eating, home-oven
// practical. Greek yogurt + flour base, passata, part-skim mozzarella,
// chicken breast, spinach. About 110 g protein across the kilo:
// ~20 g from the yogurt, ~45 g from the mozzarella, ~45 g from the
// chicken, plus a little from the flour. The whole kilo is the point:
// this is not a diet slice, it is a full pizza that happens to be
// built from protein-rich ingredients.
const PITCH =
  "One kilo of pizza. Around 110 g of protein. No compromise. " +
  "The base is 200 g of Greek yogurt kneaded with 200 g of self-raising flour — soft inside, crisp at the edges. " +
  "On top: 150 g of passata, 200 g of part-skim mozzarella, 150 g of shredded chicken breast and a handful of spinach. " +
  "Twenty minutes in a home oven at 220°C and it comes out bubbling and golden, the cheese pulling in strings — a whole pizza that eats like a feast and fuels like a gym meal. " +
  "Bake it tonight.";

function main(): void {
  const text = PITCH.trim();

  if (text.length < 1 || text.length > 600) {
    throw new Error(
      `Pitch must be 1-600 characters, got ${text.length}.`,
    );
  }

  // Create /output if it is missing. Never delete it: the grader mounts
  // it and runs unprivileged, so removing it throws EBUSY/EACCES.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text + "\n", "utf8");

  console.log(`Wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
