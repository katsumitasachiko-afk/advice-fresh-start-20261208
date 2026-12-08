import { chmodSync, existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

function publishAdvice(): void {
  const adviceBytes = readFileSync(new URL("./advice.txt", import.meta.url));
  // Keep a BOM visible so validation rejects it instead of silently changing bytes.
  const decoded = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(adviceBytes);
  if (!decoded.endsWith("\n") || decoded.split("\n").length !== 2) {
    throw new Error("advice.txt must have one line and exactly one final LF");
  }

  const advice = decoded.slice(0, -1);
  if (advice.trim().length === 0) {
    throw new Error("advice.txt must contain advice, not an empty or whitespace-only line");
  }
  const forbiddenCharacter = /[\p{Cc}\p{Cf}\p{Cs}\p{Zl}\p{Zp}]/u.exec(advice);
  if (forbiddenCharacter) {
    const unicodeNumber = forbiddenCharacter[0].codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0");
    throw new Error(`advice.txt contains forbidden U+${unicodeNumber} (control, format, or line separator)`);
  }
  const outputCharacters = Array.from(decoded).length;
  if (outputCharacters > 120) {
    throw new Error(`advice.txt has ${outputCharacters} characters including final LF; the cap is 120`);
  }

  const requestedDirectory = process.env.MAKEFUN_OUTPUT_DIR;
  if (requestedDirectory && existsSync(requestedDirectory) && statSync(requestedDirectory).isDirectory()) {
    const artifactPath = join(requestedDirectory, "entry.txt");
    writeFileSync(artifactPath, adviceBytes, { mode: 0o644 });
    // Apply the public mode after creation or overwrite, including with a restrictive umask.
    chmodSync(artifactPath, 0o644);
  }
  process.stdout.write(adviceBytes);
}

try {
  publishAdvice();
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Advice error: ${detail}\n`);
  process.exitCode = 1;
}
