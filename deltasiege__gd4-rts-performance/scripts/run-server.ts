import { getOSData } from ".";
import { resolve } from "path";

const { projectDir, buildProfile, extension } = getOSData(Bun.argv[2]);
const serverBin = resolve(
  projectDir,
  "server",
  "dist",
  buildProfile,
  `DeltaSiege.${extension}`
);

const args = Bun.argv.slice(3);

console.log(`-> Running ${serverBin} ${args.join(" ")}`);
const proc = Bun.spawn([serverBin, ...args], {
  stdout: "inherit",
  stderr: "inherit",
});

await proc.exited;
