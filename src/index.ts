import { detectFrameworks, usesTypeScript } from "./detect.js";
import { fetchPackageJson, isGitHubUrl, parseGitHubUrl } from "./github.js";
import { readPackageJson, type PackageJson } from "./package-json.js";
import { formatScriptsTable } from "./scripts.js";

// The input can be a local folder or a GitHub link.
async function loadPackageJson(input: string): Promise<PackageJson> {
  if (isGitHubUrl(input)) {
    return fetchPackageJson(parseGitHubUrl(input));
  }
  return readPackageJson(input);
}

async function main(): Promise<void> {
  // process.argv = ["node", "index.js", <first argument>, ...]
  const input = process.argv[2] ?? ".";

  try {
    const pkg = await loadPackageJson(input);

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
