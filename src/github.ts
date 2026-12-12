import { parsePackageJson, type PackageJson } from "./package-json.js";

export interface GitHubRepo {
  owner: string;
  repo: string;
}

export function isGitHubUrl(input: string): boolean {
  return /^(https?:\/\/)?(www\.)?github\.com\//i.test(input);
}

// Accepts links such as:
//   https://github.com/owner/repo
//   https://github.com/owner/repo.git
//   https://github.com/owner/repo/tree/main/src
//   github.com/owner/repo
export function parseGitHubUrl(input: string): GitHubRepo {
  const withProtocol = /^https?:\/\//i.test(input) ? input : `https://${input}`;

  let url: URL;
  try {
    url = new URL(withProtocol);
  } catch {
    throw new Error(`"${input}" is not a valid URL`);
  }

  const host = url.hostname.toLowerCase();
  if (host !== "github.com" && host !== "www.github.com") {
    throw new Error(`"${input}" is not a github.com link`);
  }

  const [owner, rawRepo] = url.pathname.split("/").filter(Boolean);
  const repo = rawRepo?.replace(/\.git$/, "");
  if (!owner || !repo) {
    throw new Error(`"${input}" does not point to a repository (expected github.com/owner/repo)`);
  }

  return { owner, repo };
}

// Downloads package.json from the repository's default branch.
export async function fetchPackageJson({ owner, repo }: GitHubRepo): Promise<PackageJson> {
  const source = `${owner}/${repo}`;
  const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/package.json`;

  let response: Response;
  try {
    response = await fetch(rawUrl);
  } catch {
    throw new Error(`Could not reach GitHub. Check your internet connection.`);
  }

  if (response.status === 404) {
    throw new Error(
      `No package.json found in ${source} (the repository may not exist, be private, or not be a JavaScript project)`,
    );
  }
  if (!response.ok) {
    throw new Error(`GitHub returned HTTP ${response.status} for ${source}`);
  }

  return parsePackageJson(await response.text(), source);
}
