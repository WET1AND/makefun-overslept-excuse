// Funniest excuse for oversleeping, cap 120 chars.
// Judged on funniest excuse. Chosen angle: dreams got a 3-hour extension because the plot got good — short, deadpan, twist at the end.
// Parent review: agreed — under the 120 cap with room to spare; the plot tag lands fast.
import { mkdirSync, writeFileSync } from "node:fs";
const LIMIT = 120;
const line = "I didn't oversleep, I just gave my dreams a 3-hour extension because the plot finally got good.";
if (line.length > LIMIT) throw new Error("entry too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
