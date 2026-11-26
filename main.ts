// The Dog Reviews the Mailman — one original one-line review, in the
// dog's own voice.
//
// The review: five stars, but not without a grievance. The mailman is
// punctual, brave, and smells wonderful — yet after all these years he
// has never once brought a treat, and still runs off before the dog
// can file its complaint. The complaint, of course, is filed the only
// way a dog can file one: in bark form, on his shoe.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Five stars for the mailman: he shows up every single day, has never " +
  "once brought a treat, and runs off before I can file my complaint " +
  "— in bark form, on his shoe.";

// The gate only accepts 1–200 characters of real text, so refuse to
// write anything that would fail it instead of shipping a bad entry.
const trimmed = review.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`review must be 1-200 characters, got ${trimmed.length}`);
}

// The grader hands us the output directory through the environment;
// fall back to /output, the path the rules name.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), trimmed, "utf8");

// Say it out loud, too: a review this honest deserves to be heard.
console.log(trimmed);
