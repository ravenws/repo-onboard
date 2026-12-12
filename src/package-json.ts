import { readFile } from "node:fs/promises";
import path from "node:path";

// The parts of package.json this tool cares about.
// "?" means the field may be missing.
export interface PackageJson {
  name?: string;
  version?: string;
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}

export async function readPackageJson(folder: string): Promise<PackageJson> {
  const filePath = path.join(folder, "package.json");

  let text: string;
  try {
    text = await readFile(filePath, "utf8");
  } catch (error) {
    if (isNodeError(error) && error.code === "ENOENT") {
      throw new Error(`No package.json found in ${path.resolve(folder)}`);
    }
    throw error;
  }

  try {
    return JSON.parse(text) as PackageJson;
  } catch {
    throw new Error(`package.json in ${path.resolve(folder)} is not valid JSON`);
  }
}

// Node.js file errors carry a "code", e.g. ENOENT = "file not found".
function isNodeError(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && "code" in error;
}
