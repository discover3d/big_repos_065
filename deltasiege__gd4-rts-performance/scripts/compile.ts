// Compiles GDExtension C++ addon code into /lib
import { $ } from "bun";
import { getOSData } from ".";
import { resolve } from "path";

const { name, projectDir, sconsPlatform } = getOSData(Bun.argv[2]);
const sconsDir = resolve(projectDir, "scripts", "bin", "scons");
const sconsPy = resolve(sconsDir, "scons.py");
const addonDir = resolve(projectDir, "addons", name);
const gdextFileSrc = resolve(addonDir, "src", "gdextension.txt");
const gdextFileDest = resolve(addonDir, `${name}.gdextension`);

export async function main() {
  await copyFile(gdextFileSrc, gdextFileDest);
  await runSconstruct();
}

async function runSconstruct() {
  console.log("Running SConstruct");
  await $`python ${sconsPy} platform=${sconsPlatform}`.cwd(addonDir);
}

async function copyFile(from: string, to: string) {
  const original = Bun.file(from);
  if (!original) return console.error(`File not found: ${original}`);
  console.log(`Copying ${from} to ${to}`);
  await Bun.write(to, original, { createPath: true });
}

await main();
