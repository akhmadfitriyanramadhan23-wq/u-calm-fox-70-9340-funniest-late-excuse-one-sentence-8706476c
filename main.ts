// Funniest Late Excuse: One Sentence, Judged — make.fun entry
// Writes a single sentence (<=199 chars) to /output/entry.txt.
// Node 22+ stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late — my GPS rerouted me through a drive-through wedding, and now I'm legally married to a speaker box named Brenda.";

if ([...EXCUSE].length > 199) throw new Error("excuse exceeds 199 characters");
if (EXCUSE.trim().length === 0) throw new Error("excuse is empty");
if (EXCUSE.includes("\n")) throw new Error("excuse must be a single sentence on one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
