import { describe, expect, it } from "vitest";
import { detectFrameworks, usesTypeScript } from "../src/detect.js";

describe("detectFrameworks", () => {
  it("detects React", () => {
    expect(detectFrameworks({ dependencies: { react: "^19.0.0" } })).toEqual(["React"]);
  });

  it("lists Next.js before React for a Next.js app", () => {
    const pkg = { dependencies: { next: "^16.0.0", react: "^19.0.0" } };
    expect(detectFrameworks(pkg)).toEqual(["Next.js", "React"]);
  });

  it("detects Express", () => {
    expect(detectFrameworks({ dependencies: { express: "^5.0.0" } })).toEqual(["Express"]);
  });

  it("also looks in devDependencies", () => {
    expect(detectFrameworks({ devDependencies: { vue: "^3.5.0" } })).toEqual(["Vue"]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(detectFrameworks({ dependencies: { lodash: "^4.0.0" } })).toEqual([]);
    expect(detectFrameworks({})).toEqual([]);
  });
});

describe("usesTypeScript", () => {
  it("is true when typescript is a dependency", () => {
    expect(usesTypeScript({ devDependencies: { typescript: "^7.0.0" } })).toBe(true);
  });

  it("is false otherwise", () => {
    expect(usesTypeScript({ dependencies: { react: "^19.0.0" } })).toBe(false);
  });
});
