import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry, my neighbour's dog sat on my car keys and held out for ten minutes before accepting a biscuit as ransom.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
console.log(entry.length + " chars");
