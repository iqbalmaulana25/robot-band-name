// Name the Robot Band
// Writes one funny robot band name plus its hit song to /output/entry.txt
// Entry is 110 chars, inside the 200-char limit.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The Buffer Overflows — their hit '404: Love Not Found' is just dial-up noises and one robot sobbing in binary.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
