import { describe, expect, it } from "vitest";
import { formatScriptsTable } from "../src/scripts.js";

describe("formatScriptsTable", () => {
  it("lines up script names and commands in columns", () => {
    const table = formatScriptsTable({ dev: "tsx src/index.ts", build: "tsc" });

    expect(table).toBe(
      [
        "Script  Command",
        "------  ----------------",
        "dev     tsx src/index.ts",
        "build   tsc",
      ].join("\n"),
    );
  });

  it("says so when there are no scripts", () => {
    expect(formatScriptsTable({})).toBe("No npm scripts found.");
    expect(formatScriptsTable(undefined)).toBe("No npm scripts found.");
  });
});
