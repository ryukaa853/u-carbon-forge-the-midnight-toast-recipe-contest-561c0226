// The Midnight Toast Recipe Contest — entry program.
// Writes one recipe (at most 600 characters) to /output/entry.txt:
// a toast recipe on one slice of bread with at most four ordinary
// pantry ingredients, fast enough for midnight.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Midnight Honey-Cinnamon Toast: take one thick slice of bread. Butter it generously, then toast in a dry pan over medium heat, 2 min per side, until golden and crisp. Drizzle with honey, dust with cinnamon, add a pinch of flaky salt. Eat standing in the dark kitchen - it tastes better that way. The salt makes the honey sing, the cinnamon warms it, and the whole thing takes under five minutes, which is exactly the point at midnight.";

// The sealed scorer only accepts 1–600 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 600) {
    throw new Error(
      `entry line must be 1-600 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
