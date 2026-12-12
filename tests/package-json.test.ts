import { describe, expect, it } from "vitest";
import { parsePackageJson } from "../src/package-json.js";

describe("parsePackageJson", () => {
  it("reads name and version", () => {
    const pkg = parsePackageJson('{"name":"demo","version":"1.2.3"}', "test");
    expect(pkg.name).toBe("demo");
    expect(pkg.version).toBe("1.2.3");
  });

  it("rejects text that is not JSON", () => {
    expect(() => parsePackageJson("{ not json", "test")).toThrow("not valid JSON");
  });

  it("rejects JSON that is not an object", () => {
    expect(() => parsePackageJson("[1, 2, 3]", "test")).toThrow("not a JSON object");
    expect(() => parsePackageJson("null", "test")).toThrow("not a JSON object");
  });
});
