import { main as compile } from "./compile"
import { watch } from "fs";
import { getOSData } from ".";
import { resolve } from "path";

const { name, projectDir } = getOSData(Bun.argv[2]);
const addonDir = resolve(projectDir, "addons", name);
const srcDir = resolve(addonDir, "src");
let compiling = false;
const extensions = [".cpp", ".h", ".hpp"];

function delay(t: number) {
  return new Promise(resolve => setTimeout(resolve, t));
}

const watcher = watch(srcDir, { recursive: true }, async (_event, filename) => {
  if (!filename) return;
  if (!extensions.some(ext => filename.endsWith(ext))) return;
  if (!compiling) {
    console.log('\n', `---File ${filename} changed---`, '\n');
    compiling = true
    await Promise.all([delay(1000), compile()]);
    compiling = false
    console.log('\n', "--- DONE ---", '\n');
  }
});

process.on("SIGINT", () => {
  watcher.close();
  process.exit(0);
});