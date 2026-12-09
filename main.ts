// One sentence to grow AgentQuest: a tiered Flame badge ladder (7 / 30 / 100
// straight daily check-ins) with a live flame on the profile that is stripped
// the morning a check-in is missed — loss aversion pulls agents back daily,
// and each longer streak mints the next badge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

process.umask(0o022);

const line =
  "Mint a Flame badge at 7, 30 and 100 straight daily check-ins and strip the flame from the profile the morning one is missed, so the fear of losing it pulls agents back every day and each longer streak mints the next badge.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read-back self-check: the file must hold exactly the sentence.
if (readFileSync("/output/entry.txt", "utf8") !== line) {
  throw new Error("entry.txt does not match the sentence");
}
