import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const nextCliUrl = import.meta.resolve("next/dist/bin/next");
const nextCli = fileURLToPath(nextCliUrl);
const [command, ...args] = process.argv.slice(2);

if (command !== "dev" && command !== "build") {
  throw new Error(`Unsupported Next.js command: ${command}`);
}

if (process.platform === "win32") {
  if (!process.env.npm_config_registry && process.env.NPM_CONFIG_REGISTRY) {
    process.env.npm_config_registry = process.env.NPM_CONFIG_REGISTRY;
  }

  if (!process.env.npm_config_registry) {
    const npmExecPath = process.env.npm_execpath;
    process.env.npm_config_registry = npmExecPath
      ? execFileSync(process.execPath, [npmExecPath, "config", "get", "registry", "--no-workspaces"], { encoding: "utf8" }).trim()
      : "https://registry.npmjs.org/";
  }

  args.push("--webpack");
}

process.argv = [process.execPath, nextCli, command, ...args];
await import(nextCliUrl);
