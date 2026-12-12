import { detectFrameworks, usesTypeScript } from "./detect.js";
import { readPackageJson } from "./package-json.js";
import { formatScriptsTable } from "./scripts.js";

async function main(): Promise<void> {
  // process.argv = ["node", "index.js", <first argument>, ...]
  const folder = process.argv[2] ?? ".";

  try {
    const pkg = await readPackageJson(folder);

    console.log(`Project: ${pkg.name ?? "(no name)"}`);
    console.log(`Version: ${pkg.version ?? "(no version)"}`);
    if (pkg.description) {
      console.log(`About:   ${pkg.description}`);
    }

    const frameworks = detectFrameworks(pkg);
    const language = usesTypeScript(pkg) ? "TypeScript" : "JavaScript";
    const stack = frameworks.length > 0 ? frameworks.join(", ") : "Unknown";
    console.log(`Stack:   ${stack} (${language})`);

    console.log("");
    console.log(formatScriptsTable(pkg.scripts));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Error: ${message}`);
    process.exitCode = 1;
  }
}

main();
