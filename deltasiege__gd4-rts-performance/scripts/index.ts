import { resolve } from "path";

type Platform = "linux" | "win32";
type OSData = {
  name: string;
  projectDir: string;
  extension: string;
  godotUrl: string;
  godotBin: string;
  buildProfile: string;
  sconsUrl: string;
  sconsPlatform: string;
};

export function getOSData(_platform?: string): OSData {
  const platform = (_platform || process.platform) as Platform;
  const godotBaseUrl = "https://github.com/godotengine/godot/releases/download";
  const godotUrls = {
    linux: `${godotBaseUrl}/4.2.1-stable/Godot_v4.2.1-stable_linux.x86_64.zip`,
    win32: `${godotBaseUrl}/4.2.1-stable/Godot_v4.2.1-stable_win64.exe.zip`,
  };
  const sconsUrl =
    "http://prdownloads.sourceforge.net/scons/scons-local-4.7.0.zip";
  const extensions = {
    linux: "x86_64",
    win32: "exe",
  };
  const sconsPlatforms = {
    linux: "linux",
    win32: "windows",
  };
  const buildProfiles = {
    linux: "linux",
    win32: "windows",
  };
  const extension = extensions[platform];
  return {
    name: "wip",
    projectDir: resolve(import.meta.dir, ".."),
    extension,
    godotUrl: godotUrls[platform],
    godotBin: resolve(import.meta.dir, "bin", "godot", `godot.${extension}`),
    buildProfile: buildProfiles[platform],
    sconsPlatform: sconsPlatforms[platform],
    sconsUrl,
  };
}
