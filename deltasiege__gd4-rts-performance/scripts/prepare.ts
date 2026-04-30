// Downloads and unzips required binaries for the current / provided platform
import { $ } from "bun";
import fs from "fs";
import decompress from "decompress"; // https://github.com/kevva/decompress
import { getOSData } from ".";
import { resolve } from "path";

const { projectDir, godotUrl } = getOSData(Bun.argv[2]);
const outputDir = resolve(projectDir, "scripts", "bin");

async function main() {
  await getDependencies();
}

async function getDependencies() {
  const etDest = resolve(
    process.env.HOME || "",
    ".local/share/godot/export_templates/4.2.1.stable"
  );
  createFolder(etDest);
  const promises = [
    downloadAndUnzip(godotUrl, "godot"),
    gcloudDownload("gs://delta-siege.appspot.com/*.x86_64", etDest),
  ];
  await Promise.all(promises);
}

async function downloadAndUnzip(
  url: string,
  name: string,
  checkFile?: string,
  skipCopy: boolean = false
) {
  if (!url || !name) throw new Error("Invalid downloadAndUnzip parameters");
  const zipFile = url.split("/").pop();
  if (!zipFile)
    throw new Error(`Couldn't determine zipFile name from url ${url}`);
  const outDir = resolve(outputDir, name);
  const zipPath = resolve(outDir, zipFile);
  const _checkFile = checkFile || zipFile.replaceAll(".zip", "");
  const unzippedPath = resolve(outDir, _checkFile);
  const checkFileExtension = _checkFile.split(".").pop();
  const copiedPath = resolve(outDir, `${name}.${checkFileExtension}`);

  const isDownloaded = await Bun.file(zipPath).exists();
  const isUnzipped = await Bun.file(unzippedPath).exists();
  const isCopied = await Bun.file(copiedPath).exists();

  if (isCopied) return console.log(`${copiedPath} already present`);
  if (!isDownloaded) await download(url, zipPath);
  else console.log(`${zipPath} already downloaded`);
  if (!isUnzipped) await unzip(zipPath, outDir);
  else console.log(`${unzippedPath} already unzipped`);
  if (!isCopied && !skipCopy) await copyFile(unzippedPath, copiedPath);
}

async function gcloudDownload(url: string, to: string) {
  if (!url) return;
  console.log(`Downloading '${url}' to '${to}'`);
  await $`gcloud storage cp '${url}' '${to}'`;
}

async function createFolder(path: string) {
  if (!path) return;
  if (fs.existsSync(path)) return console.log(`${path} already exists`);
  console.log(`Creating folder ${path}`);
  fs.mkdirSync(path);
}

async function download(url: string, to: string) {
  if (!url) return;
  console.log(`Downloading ${url} to ${to}`);
  const response = await fetch(url);
  await Bun.write(to, await response.arrayBuffer());
}

async function unzip(from: string, to: string) {
  if (!from || !to) return;
  console.log(`Unzipping ${from} to ${to}`);
  await decompress(from, to);
}

async function copyFile(from: string, to: string) {
  const original = Bun.file(from);
  if (!original) throw new Error(`File not found: ${original}`);
  console.log(`Copying ${from} to ${to}`);
  await Bun.write(to, original);
}

main();
