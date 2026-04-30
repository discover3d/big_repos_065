import { $ } from "bun";
import { getOSData } from ".";
import { resolve, dirname } from "path";
import { mkdir } from "fs/promises";

const {
  projectDir,
  godotBin,
  buildProfile,
  extension: ext,
} = getOSData(Bun.argv[2]);

const serverDir = resolve(projectDir, "server");
const serverSrc = resolve(serverDir, "src");
const serverOut = resolve(serverDir, "dist", buildProfile, `DeltaSiege.${ext}`);

async function build(
  srcPath: string,
  outPath: string,
  profile: string = buildProfile
) {
  console.log(`-> Exporting to ${outPath}`);
  await mkdir(dirname(outPath), { recursive: true });
  await $`${godotBin} --headless --path ${srcPath} --export-release ${profile} --windowed --resolution 64x64 --position 0,0 ${outPath}`;
}

const promises = [build(serverSrc, serverOut)];

await Promise.all(promises);
console.log("-> Done!");
