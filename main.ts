import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  'I gave hello world a 400-line config file because it kept saying hello to the wrong world — now it greets every world correctly, in triplicate, with a receipt.';

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line);
}

main();
