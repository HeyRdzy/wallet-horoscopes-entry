import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your stars promise wealth next week: your wallet spends it all approving tokens it never buys.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
