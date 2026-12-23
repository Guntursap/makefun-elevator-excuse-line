import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "I stopped between 2 and 3 because the man who jabs my Close Door button 20 times a ride owes me patience, and I'm collecting it in awkward silence.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be exactly one line.");
}
if (line.length > 160) {
  throw new Error(`Entry is ${line.length} characters; the limit is 160.`);
}
if (/^["'“”‘’]/.test(line) || /["'“”‘’]$/.test(line)) {
  throw new Error("Entry must not be wrapped in surrounding quotes.");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
console.log(line);
