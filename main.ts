// One-Star Reviews of Planet Earth — entry program.
//
// Writes the final one-line review to /output/entry.txt.
// The entry is 99 characters of plain UTF-8 text, written with no trailing
// newline, so it passes the gate (1-159 characters, not only white space).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star. Nice planet, terrible checkout: you pay with your whole life and the receipt is a fossil.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
