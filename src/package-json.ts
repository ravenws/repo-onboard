import { readFile } from "node:fs/promises";
import path from "node:path";

// The parts of package.json this tool cares about.
// "?" means the field may be missing.
export interface PackageJson {
  name?: string;
  version?: string;
  description?: string;
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}

// Turn the text of a package.json into an object.
// "source" is only used to make error messages clearer.
export function parsePackageJson(text: string, source: string): PackageJson {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`package.json in ${source} is not valid JSON`);
  }

  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    throw new Error(`package.json in ${source} is not a JSON object`);
  }
  return data as PackageJson;
}

export async function readPackageJson(folder: string): Promise<PackageJson> {
  const filePath = path.join(folder, "package.json");
  const source = path.resolve(folder);

  let text: string;
  try {
    text = await readFile(filePath, "utf8");
  } catch (error) {
    if (isNodeError(error) && error.code === "ENOENT") {
      throw new Error(`No package.json found in ${source}`);
    }
    throw error;
  }

  return parsePackageJson(text, source);
}

// Node.js file errors carry a "code", e.g. ENOENT = "file not found".
function isNodeError(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && "code" in error;
}
