import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line = "I'm at 3%: enough battery to die dramatically right as you open Maps, but not enough to tell you where you are.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

try {
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Could not write entry.txt: ${message}\n`);
  process.exitCode = 1;
  process.exit();
}

process.stdout.write(`${line}\n`);
