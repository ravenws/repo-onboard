import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchPackageJson, isGitHubUrl, parseGitHubUrl } from "../src/github.js";

describe("isGitHubUrl", () => {
  it("recognises GitHub links", () => {
    expect(isGitHubUrl("https://github.com/owner/repo")).toBe(true);
    expect(isGitHubUrl("github.com/owner/repo")).toBe(true);
  });

  it("treats other input as a local folder", () => {
    expect(isGitHubUrl(".")).toBe(false);
    expect(isGitHubUrl("../my-project")).toBe(false);
  });
});

describe("parseGitHubUrl", () => {
  it.each([
    "https://github.com/owner/repo",
    "https://github.com/owner/repo/",
    "https://github.com/owner/repo.git",
    "https://github.com/owner/repo/tree/main/src",
    "github.com/owner/repo",
    "https://www.github.com/owner/repo",
  ])("reads owner and repo from %s", (input) => {
    expect(parseGitHubUrl(input)).toEqual({ owner: "owner", repo: "repo" });
  });

  it("rejects links to other sites", () => {
    expect(() => parseGitHubUrl("https://gitlab.com/owner/repo")).toThrow("not a github.com link");
  });

  it("rejects links without a repository", () => {
    expect(() => parseGitHubUrl("https://github.com/owner")).toThrow("does not point to a repository");
  });
});

describe("fetchPackageJson", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("parses the downloaded package.json", async () => {
    vi.stubGlobal("fetch", async () => new Response('{"name":"demo"}', { status: 200 }));
    await expect(fetchPackageJson({ owner: "o", repo: "r" })).resolves.toEqual({ name: "demo" });
  });

  it("explains a 404 clearly", async () => {
    vi.stubGlobal("fetch", async () => new Response("Not Found", { status: 404 }));
    await expect(fetchPackageJson({ owner: "o", repo: "r" })).rejects.toThrow(
      "No package.json found in o/r",
    );
  });
});
