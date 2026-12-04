import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your stars promise wealth next week: your wallet says yes to 11 tokens, buys 0.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
