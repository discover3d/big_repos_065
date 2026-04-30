import { $ } from "bun";
import { getOSData } from ".";
import { resolve } from "path";

const { projectDir, godotBin } = getOSData(Bun.argv[2]);
const serverDir = resolve(projectDir, "server", "src");

await $`${godotBin} --path ${serverDir} --headless`.nothrow();

