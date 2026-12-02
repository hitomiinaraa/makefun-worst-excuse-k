import { mkdirSync, writeFileSync } from "node:fs";
// small replies, honest timing

const entry =
  "I drafted a heartfelt reply in my head, but my thumbs unionized, went on strike, and only released the letter k.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
